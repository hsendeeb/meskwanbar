/**
 * Store-wide constants shared across the storefront.
 * Prices are in Saudi Riyals (ر.س).
 */
export const CURRENCY = 'ر.س';
export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_COST = 25;
export const EXPRESS_SHIPPING_COST = 45;
export const EXPRESS_FREE_THRESHOLD = 500;
export const TAX_NOTE = 'الأسعار شاملة ضريبة القيمة المضافة';

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    title: 'شحن قياسي',
    description: 'التوصيل خلال ٢–٤ أيام عمل',
    cost: STANDARD_SHIPPING_COST,
    freeFrom: FREE_SHIPPING_THRESHOLD,
  },
  {
    id: 'express',
    title: 'شحن سريع',
    description: 'التوصيل خلال ١–٢ يوم عمل',
    cost: EXPRESS_SHIPPING_COST,
    freeFrom: EXPRESS_FREE_THRESHOLD,
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'cod',
    title: 'الدفع عند الاستلام',
    description: 'ادفع نقداً أو بالبطاقة عند وصول الطلب',
  },
  {
    id: 'bank_transfer',
    title: 'تحويل بنكي',
    description: 'نرسل لك تفاصيل الحساب بعد تأكيد الطلب',
  },
];

export const SAUDI_CITIES = [
  'الرياض',
  'جدة',
  'مكة المكرمة',
  'المدينة المنورة',
  'الدمام',
  'الخبر',
  'الطائف',
  'أبها',
  'تبوك',
  'بريدة',
  'مدينة أخرى',
];

/** Demo promo codes — move to a `promo_codes` table when going live. */
export const PROMO_CODES = {
  MESK10: { code: 'MESK10', percent: 10, label: 'خصم ١٠٪ على إجمالي الطلب' },
  WELCOME15: { code: 'WELCOME15', percent: 15, label: 'خصم ١٥٪ لأول طلب' },
};

export const SORT_OPTIONS = [
  { value: 'featured', label: 'الترتيب المميز' },
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-asc', label: 'الأقل سعراً' },
  { value: 'price-desc', label: 'الأعلى سعراً' },
];

/** Shop filter pills. `category` maps to categories.slug (null = all). */
export const SHOP_FILTERS = [
  { id: 'all', label: 'الكل', category: null },
  { id: 'perfumes', label: 'عطور', category: 'perfumes' },
  { id: 'soap', label: 'صابون', category: 'soap' },
  { id: 'care', label: 'عناية', category: 'body-care' },
  { id: 'gift-sets', label: 'مجموعات الهدايا', category: 'gift-sets' },
];
