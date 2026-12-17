/**
 * Store-wide constants shared across the storefront.
 * Prices are in US dollars ($).
 */
export const CURRENCY = '$';
export const STANDARD_SHIPPING_COST = 25;
export const EXPRESS_SHIPPING_COST = 45;
export const TAX_NOTE = 'الأسعار شاملة ضريبة القيمة المضافة';

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    title: 'شحن قياسي',
    description: 'التوصيل خلال 2–4 أيام عمل',
    cost: STANDARD_SHIPPING_COST,
  },
  {
    id: 'express',
    title: 'شحن سريع',
    description: 'التوصيل خلال 1–2 يوم عمل',
    cost: EXPRESS_SHIPPING_COST,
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

export const LEBANESE_CITIES = [
  'جباع',
  'النبطية',
  'صيدا',
  'صور',
  'بيروت',
  'طرابلس',
  'جبيل',
  'جونية',
  'زحلة',
  'بعلبك',
  'مدينة أخرى',
];

/** Demo promo codes — move to a `promo_codes` table when going live. */
export const PROMO_CODES = {
  MESK10: { code: 'MESK10', percent: 10, label: 'خصم 10٪ على إجمالي الطلب' },
  WELCOME15: { code: 'WELCOME15', percent: 15, label: 'خصم 15٪ لأول طلب' },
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
