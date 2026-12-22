/**
 * Store-wide constants shared across the storefront.
 * Prices are in US dollars ($).
 */
export const CURRENCY = '$';
export const SHOP_PAGE_SIZE = 30;
export const TAX_NOTE = 'الأسعار شاملة ضريبة القيمة المضافة';
export const DELIVERY_FEE_NOTE = 'رسوم التوصيل تحددها شركة التوصيل وتُدفع عند الاستلام.';

/** Store WhatsApp number in international format (digits only, no plus or leading zero). */
export const WHATSAPP_NUMBER = '9613059524';

export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61594148558832';

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    title: 'شحن قياسي',
    description: 'التوصيل خلال 2–4 أيام عمل',
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'cod',
    title: 'الدفع عند الاستلام',
    description: 'ادفع نقداً عند استلام طلبك',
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
