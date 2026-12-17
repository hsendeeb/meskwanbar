import { CURRENCY } from './constants';

const numberFormatter = new Intl.NumberFormat('ar-SA');
const decimalFormatter = new Intl.NumberFormat('ar-SA', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** 185 → "١٨٥" */
export const formatNumber = (value) => numberFormatter.format(Number(value) || 0);

/** 185 → "١٨٥ ر.س" */
export const formatPrice = (value) => `${formatNumber(Math.round(Number(value) || 0))} ${CURRENCY}`;

/** 4.8 → "٤٫٨" */
export const formatRating = (value) => decimalFormatter.format(Number(value) || 0);

/** Arabic-aware count phrasing: 1 منتج، 2 منتجان، 5 منتجات، 16 منتجاً */
export function formatCount(count, forms = {}) {
  const { one = 'منتج', two = 'منتجان', few = 'منتجات', many = 'منتجاً' } = forms;
  const n = Number(count) || 0;
  let word = one;
  if (n === 2) word = two;
  else if (n >= 3 && n <= 10) word = few;
  else if (n >= 11 && n <= 99) word = many;
  else if (n > 99) {
    const rest = n % 100;
    if (rest >= 3 && rest <= 10) word = few;
    else if (rest >= 11 && rest <= 99) word = many;
  }
  return `${formatNumber(n)} ${word}`;
}

export const productCountLabel = (count) =>
  formatCount(count, { one: 'منتج', two: 'منتجان', few: 'منتجات', many: 'منتجاً' });

export const itemCountLabel = (count) =>
  formatCount(count, { one: 'منتج', two: 'منتجان', few: 'منتجات', many: 'منتجاً' });

/** Returns integer discount percentage, or null when there is no real discount. */
export function getDiscountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round((1 - price / compareAtPrice) * 100);
}

