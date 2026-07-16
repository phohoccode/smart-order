-- A NULL zone fee inherits the global default; zero now explicitly means free.
ALTER TABLE `delivery_zones`
  MODIFY `deliveryFee` DECIMAL(12, 2) NULL;

-- Before this migration zero meant "fall back to global settings" in code.
UPDATE `delivery_zones`
SET `deliveryFee` = NULL
WHERE `deliveryFee` = 0;

-- Normalize legacy defaults before enforcing one active default per customer.
ALTER TABLE `customer_addresses`
  ADD COLUMN `defaultKey` VARCHAR(191) NULL;

UPDATE `customer_addresses`
SET `isDefault` = false
WHERE `deletedAt` IS NOT NULL AND `isDefault` = true;

UPDATE `customer_addresses` AS older
INNER JOIN `customer_addresses` AS newer
  ON newer.`customerId` = older.`customerId`
  AND newer.`deletedAt` IS NULL
  AND newer.`isDefault` = true
  AND (
    newer.`createdAt` > older.`createdAt`
    OR (newer.`createdAt` = older.`createdAt` AND newer.`id` > older.`id`)
  )
SET older.`isDefault` = false
WHERE older.`deletedAt` IS NULL AND older.`isDefault` = true;

UPDATE `customer_addresses`
SET `defaultKey` = CASE
  WHEN `isDefault` = true AND `deletedAt` IS NULL THEN `customerId`
  ELSE NULL
END;

CREATE UNIQUE INDEX `customer_addresses_defaultKey_key`
  ON `customer_addresses`(`defaultKey`);

-- Existing AI logs receive a deterministic hash and the same 30-day policy.
ALTER TABLE `ai_recommendation_logs`
  ADD COLUMN `promptHash` CHAR(64) NULL,
  ADD COLUMN `expiresAt` DATETIME(3) NULL;

UPDATE `ai_recommendation_logs`
SET
  `promptHash` = SHA2(`prompt`, 256),
  `expiresAt` = DATE_ADD(`createdAt`, INTERVAL 30 DAY);

ALTER TABLE `ai_recommendation_logs`
  MODIFY `promptHash` CHAR(64) NOT NULL,
  MODIFY `expiresAt` DATETIME(3) NOT NULL;

CREATE INDEX `ai_recommendation_logs_expiresAt_idx`
  ON `ai_recommendation_logs`(`expiresAt`);

ALTER TABLE `audit_logs`
  ADD COLUMN `userAgent` VARCHAR(512) NULL,
  ADD COLUMN `changedFields` JSON NULL;
