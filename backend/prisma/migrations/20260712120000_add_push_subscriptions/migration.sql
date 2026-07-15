CREATE TABLE `push_subscriptions` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `endpoint` VARCHAR(1024) NOT NULL,
  `p256dh` VARCHAR(255) NOT NULL,
  `auth` VARCHAR(255) NOT NULL,
  `deviceName` VARCHAR(255) NULL,
  `browser` VARCHAR(120) NULL,
  `userAgent` VARCHAR(512) NULL,
  `expirationTime` DATETIME(3) NULL,
  `lastUsedAt` DATETIME(3) NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,

  PRIMARY KEY (`id`),
  UNIQUE INDEX `push_subscriptions_endpoint_key` (`endpoint`(512)),
  INDEX `push_subscriptions_userId_idx` (`userId`),
  INDEX `push_subscriptions_updatedAt_idx` (`updatedAt`),
  CONSTRAINT `push_subscriptions_userId_fkey`
    FOREIGN KEY (`userId`) REFERENCES `users`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
