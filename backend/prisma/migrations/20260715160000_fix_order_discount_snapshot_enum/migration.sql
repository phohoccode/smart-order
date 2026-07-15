ALTER TABLE `orders`
  MODIFY `promotionDiscountType` ENUM('PERCENT', 'FIXED_AMOUNT') NULL;
