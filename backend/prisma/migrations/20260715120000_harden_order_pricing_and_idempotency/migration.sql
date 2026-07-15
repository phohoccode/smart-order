ALTER TABLE `orders`
  ADD COLUMN `checkoutIdempotencyKey` VARCHAR(36) NULL,
  ADD COLUMN `baseDeliveryFee` DECIMAL(12, 2) NOT NULL DEFAULT 0,
  ADD COLUMN `freeDeliveryThreshold` DECIMAL(12, 2) NOT NULL DEFAULT 0,
  ADD COLUMN `promotionCode` VARCHAR(64) NULL,
  ADD COLUMN `promotionDiscountType` ENUM('PERCENT', 'AMOUNT') NULL,
  ADD COLUMN `promotionDiscountValue` DECIMAL(12, 2) NULL,
  ADD COLUMN `promotionMinOrderValue` DECIMAL(12, 2) NULL;

UPDATE `orders`
SET `baseDeliveryFee` = `deliveryFee`
WHERE `baseDeliveryFee` = 0 AND `deliveryFee` > 0;

CREATE UNIQUE INDEX `orders_customerId_checkoutIdempotencyKey_key`
  ON `orders`(`customerId`, `checkoutIdempotencyKey`);
