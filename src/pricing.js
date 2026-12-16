/** Calculate a total from unit price and quantity. */
export function calculateTotal(unitPrice, quantity) {
  if (!Number.isFinite(unitPrice) || unitPrice < 0) throw new TypeError('unitPrice must be finite and non-negative');
  if (!Number.isInteger(quantity) || quantity < 0) throw new TypeError('quantity must be a non-negative integer');
  return Math.round((unitPrice * quantity + Number.EPSILON) * 100) / 100;
}

/** Apply a discount percentage from 0 through 100. */
export function applyDiscount(total, percent) {
  if (!Number.isFinite(total) || total < 0) throw new TypeError('total must be finite and non-negative');
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) throw new RangeError('percent must be between 0 and 100');
  return Math.round((total * (1 - percent / 100) + Number.EPSILON) * 100) / 100;
}
