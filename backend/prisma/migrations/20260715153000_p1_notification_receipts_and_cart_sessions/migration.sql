-- Replace legacy client-provided cart identifiers with non-reusable hashes
-- before enforcing one cart per server-issued session token.
UPDATE `carts`
SET `sessionId` = SHA2(CONCAT('legacy:', `sessionId`, ':', `id`), 256)
WHERE `sessionId` IS NOT NULL;

ALTER TABLE `carts`
  MODIFY `sessionId` VARCHAR(64) NULL;

CREATE UNIQUE INDEX `carts_sessionId_key` ON `carts`(`sessionId`);

CREATE TABLE `notification_receipts` (
  `id` VARCHAR(191) NOT NULL,
  `notificationId` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `readAt` DATETIME(3) NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,

  UNIQUE INDEX `notification_receipts_notificationId_userId_key`(`notificationId`, `userId`),
  INDEX `notification_receipts_userId_readAt_idx`(`userId`, `readAt`),
  INDEX `notification_receipts_notificationId_idx`(`notificationId`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `notification_receipts`
  (`id`, `notificationId`, `userId`, `readAt`, `createdAt`, `updatedAt`)
SELECT
  CONCAT('nr_', LOWER(HEX(RANDOM_BYTES(12)))),
  notification.`id`,
  notification.`userId`,
  notification.`readAt`,
  notification.`createdAt`,
  CURRENT_TIMESTAMP(3)
FROM `notifications` notification
WHERE notification.`userId` IS NOT NULL;

INSERT IGNORE INTO `notification_receipts`
  (`id`, `notificationId`, `userId`, `readAt`, `createdAt`, `updatedAt`)
SELECT
  CONCAT('nr_', LOWER(HEX(RANDOM_BYTES(12)))),
  notification.`id`,
  user.`id`,
  notification.`readAt`,
  notification.`createdAt`,
  CURRENT_TIMESTAMP(3)
FROM `notifications` notification
INNER JOIN `users` user ON user.`role` = notification.`role`
WHERE notification.`role` IS NOT NULL
  AND user.`deletedAt` IS NULL
  AND user.`status` = 'ACTIVE';

ALTER TABLE `notification_receipts`
  ADD CONSTRAINT `notification_receipts_notificationId_fkey`
    FOREIGN KEY (`notificationId`) REFERENCES `notifications`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `notification_receipts_userId_fkey`
    FOREIGN KEY (`userId`) REFERENCES `users`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;
