// Price utilities for VahanBazaar

/**
 * Parse price from formatted string (e.g., "₹16,99,000" -> 1699000)
 * @param price - Formatted price string
 * @returns Numeric price value
 */
export const parsePrice = (price: string): number => {
  if (!price) return 0;
  return parseFloat(price.replace(/[^0-9.]/g, '')) || 0;
};

/**
 * Format numeric price to Indian currency format
 * @param price - Numeric price
 * @returns Formatted price string with ₹ symbol
 */
export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};

/**
 * Calculate discount percentage
 * @param originalPrice - Original price string or number
 * @param currentPrice - Current price string or number
 * @returns Discount percentage
 */
export const calculateDiscount = (originalPrice: string | number, currentPrice: string | number): number => {
  const original = typeof originalPrice === 'string' ? parsePrice(originalPrice) : originalPrice;
  const current = typeof currentPrice === 'string' ? parsePrice(currentPrice) : currentPrice;
  
  if (original <= 0 || current <= 0) return 0;
  return Math.round(((original - current) / original) * 100);
};

/**
 * Calculate EMI amount (simple calculation)
 * @param price - Vehicle price
 * @param downPayment - Down payment amount
 * @param tenure - Loan tenure in months
 * @param interestRate - Annual interest rate (default 8.5%)
 * @returns Monthly EMI amount
 */
export const calculateEMI = (
  price: string | number,
  downPayment: number = 0,
  tenure: number = 36,
  interestRate: number = 8.5
): number => {
  const principal = (typeof price === 'string' ? parsePrice(price) : price) - downPayment;
  const monthlyRate = interestRate / 12 / 100;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
  return Math.round(emi);
};