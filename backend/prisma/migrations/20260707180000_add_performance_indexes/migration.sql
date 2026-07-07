CREATE INDEX `products_status_deletedAt_categoryId_isFeatured_createdAt_idx`
  ON `products`(`status`, `deletedAt`, `categoryId`, `isFeatured`, `createdAt`);

CREATE INDEX `orders_customerId_createdAt_idx`
  ON `orders`(`customerId`, `createdAt`);

CREATE INDEX `orders_status_createdAt_idx`
  ON `orders`(`status`, `createdAt`);
