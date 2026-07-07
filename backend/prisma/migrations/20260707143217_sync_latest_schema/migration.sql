-- AlterTable
ALTER TABLE `delivery_zones` ADD COLUMN `centerAddress` VARCHAR(191) NULL,
    ADD COLUMN `latitude` DECIMAL(10, 7) NULL,
    ADD COLUMN `longitude` DECIMAL(10, 7) NULL,
    ADD COLUMN `radiusKm` DECIMAL(8, 2) NULL;
