-- Add provider-native PayOS fields so checkout links, QR payloads and webhook
-- responses are stored without overloading SmartOrder order identifiers.
ALTER TABLE `payments`
  ADD COLUMN `providerPaymentId` VARCHAR(191) NULL,
  ADD COLUMN `paymentLinkId` VARCHAR(191) NULL,
  ADD COLUMN `qrCode` TEXT NULL,
  ADD COLUMN `providerResponse` JSON NULL,
  ADD COLUMN `providerRaw` JSON NULL,
  ADD COLUMN `expiredAt` DATETIME(3) NULL;

CREATE UNIQUE INDEX `payments_providerPaymentId_key` ON `payments`(`providerPaymentId`);
CREATE UNIQUE INDEX `payments_paymentLinkId_key` ON `payments`(`paymentLinkId`);
CREATE INDEX `payments_expiredAt_idx` ON `payments`(`expiredAt`);
