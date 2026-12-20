import { isLiveBackend, supabase } from './supabase';

/**
 * Supabase data-access layer for مسك و عنبر.
 * Components use camelCase models while table rows stay snake_case.
 * Without environment variables, reads return empty collections and writes
 * explain how to connect the backend; no mock products are injected.
 */
export class ApiError extends Error {
  constructor(message, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}

const BACKEND_MESSAGE = 'اربط مشروع Supabase من ملف .env لعرض المنتجات وإتمام الطلبات.';
const normalize = (value = '') => String(value).trim().toLowerCase();
const round2 = (value) => Math.round((Number(value) || 0) * 100) / 100;
const LAST_ORDER_KEY = 'meskwanbar_last_order_v1';
const LEGACY_LAST_ORDER_KEY = 'nabta_last_order_v1';

function requireBackend() {
  if (!isLiveBackend) throw new ApiError(BACKEND_MESSAGE, 'BACKEND_NOT_CONFIGURED');
}

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0;
    const value = char === 'x' ? rand : (rand & 0x3) | 0x8;
    return value.toString(16);
  });
}

function generateOrderNumber() {
  return `MA-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

function readLastOrder() {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(window.localStorage.getItem(LAST_ORDER_KEY) || window.localStorage.getItem(LEGACY_LAST_ORDER_KEY) || 'null');
  } catch {
    return null;
  }
}

function saveLastOrder(order) {
  try {
    window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    // Confirmation remains available in router state when storage is blocked.
  }
}

function mapCategoryRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    nameAr: row.name_ar,
    nameEn: row.name_en ?? '',
    tagline: row.tagline_ar ?? '',
    descriptionAr: row.description_ar ?? '',
    imageUrl: row.image_url ?? '',
    sortOrder: row.sort_order ?? 0,
  };
}

function mapVariant(variant, index) {
  return {
    id: variant.id ?? `v${index + 1}`,
    label: variant.label ?? '',
    price: Number(variant.price) || 0,
    compareAtPrice: variant.compareAtPrice != null ? Number(variant.compareAtPrice) : null,
    stock: variant.stock != null ? Number(variant.stock) : 99,
  };
}

function mapProductRow(row) {
  const embeddedCategory = Array.isArray(row.categories) ? row.categories[0] : row.categories;
  return {
    id: row.id,
    slug: row.slug,
    nameAr: row.name_ar,
    nameEn: row.name_en ?? '',
    shortDescriptionAr: row.short_description_ar ?? '',
    descriptionAr: row.description_ar ?? '',
    howToUseAr: row.how_to_use_ar ?? '',
    categoryId: row.category_id,
    categorySlug: embeddedCategory?.slug ?? row.category_slug ?? '',
    categoryNameAr: embeddedCategory?.name_ar ?? row.category_name_ar ?? '',
    price: Number(row.price) || 0,
    compareAtPrice: row.compare_at_price != null ? Number(row.compare_at_price) : null,
    scentNotes: Array.isArray(row.scent_notes) ? row.scent_notes : [],
    notesSummaryAr: row.notes_summary_ar ?? '',
    ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
    variants: Array.isArray(row.variants) ? row.variants.map(mapVariant) : [],
    imageUrl: row.image_url ?? '',
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    rating: Number(row.rating) || 0,
    reviewsCount: Number(row.reviews_count) || 0,
    isBestseller: Boolean(row.is_bestseller),
    isNew: Boolean(row.is_new),
    isFeatured: Boolean(row.is_featured),
    stock: Number(row.stock) || 0,
    sku: row.sku ?? '',
    createdAt: row.created_at,
  };
}

export async function getCategories() {
  if (!isLiveBackend) return [];
  const { data, error } = await supabase.from('categories').select('*').order('sort_order', { ascending: true });
  if (error) throw new ApiError('تعذّر تحميل التصنيفات. حاول تحديث الصفحة.', error.code);
  return (data || []).map(mapCategoryRow);
}

function buildProductsQuery({ category = null, sort = 'featured', search = '', ids = null, count = null } = {}) {
  const select = category ? '*, categories!inner ( slug, name_ar )' : '*, categories ( slug, name_ar )';
  let query = count
    ? supabase.from('products').select(select, { count })
    : supabase.from('products').select(select);
  if (category) query = query.eq('categories.slug', category);
  if (Array.isArray(ids)) query = query.in('id', ids);
  const cleanSearch = String(search || '').replace(/[%,()]/g, ' ').trim();
  if (cleanSearch) {
    query = query.or(
      `name_ar.ilike.%${cleanSearch}%,name_en.ilike.%${cleanSearch}%,notes_summary_ar.ilike.%${cleanSearch}%,short_description_ar.ilike.%${cleanSearch}%`
    );
  }
  switch (sort) {
    case 'price-asc':
      query = query.order('price', { ascending: true }).order('created_at', { ascending: false }).order('id', { ascending: true });
      break;
    case 'price-desc':
      query = query.order('price', { ascending: false }).order('created_at', { ascending: false }).order('id', { ascending: true });
      break;
    case 'newest':
      query = query.order('created_at', { ascending: false }).order('id', { ascending: true });
      break;
    default:
      query = query
        .order('is_featured', { ascending: false })
        .order('is_bestseller', { ascending: false })
        .order('rating', { ascending: false })
        .order('created_at', { ascending: false })
        .order('id', { ascending: true });
  }
  return query;
}

export async function getProducts({ category = null, sort = 'featured', search = '', limit, offset = 0, ids = null } = {}) {
  if (!isLiveBackend) return [];
  if (Array.isArray(ids) && !ids.length) return [];
  let query = buildProductsQuery({ category, sort, search, ids });
  if (limit) query = query.range(offset, offset + limit - 1);
  const { data, error } = await query;
  if (error) throw new ApiError('تعذّر تحميل المنتجات. حاول تحديث الصفحة.', error.code);
  return (data || []).map(mapProductRow);
}

export async function getProductsPage({ category = null, sort = 'featured', search = '', limit = 30, offset = 0 } = {}) {
  if (!isLiveBackend) return { items: [], total: 0, hasMore: false };
  const safeOffset = Math.max(0, Number(offset) || 0);
  const safeLimit = Math.max(1, Number(limit) || 30);
  const query = buildProductsQuery({ category, sort, search, count: 'exact' }).range(safeOffset, safeOffset + safeLimit - 1);
  const { data, count, error } = await query;
  if (error) throw new ApiError('تعذّر تحميل المنتجات. حاول تحديث الصفحة.', error.code);
  const items = (data || []).map(mapProductRow);
  const hasExactCount = typeof count === 'number';
  const total = hasExactCount ? count : safeOffset + items.length;
  const hasMore = hasExactCount ? safeOffset + items.length < count : items.length === safeLimit;
  return { items, total, hasMore };
}

export async function getBestSellers(limit = 8) {
  if (!isLiveBackend) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*, categories ( slug, name_ar )')
    .eq('is_bestseller', true)
    .order('rating', { ascending: false })
    .limit(limit);
  if (error) throw new ApiError('تعذّر تحميل المنتجات الأكثر مبيعاً.', error.code);
  return (data || []).map(mapProductRow);
}

export async function getProductBySlug(slug) {
  if (!isLiveBackend) return null;
  const { data, error } = await supabase
    .from('products')
    .select('*, categories ( slug, name_ar )')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw new ApiError('تعذّر تحميل تفاصيل المنتج.', error.code);
  return data ? mapProductRow(data) : null;
}

export async function getProductById(id) {
  if (!isLiveBackend) return null;
  const { data, error } = await supabase.from('products').select('*, categories ( slug, name_ar )').eq('id', id).maybeSingle();
  if (error) throw new ApiError('تعذّر تحميل المنتج.', error.code);
  return data ? mapProductRow(data) : null;
}

export async function getRelatedProducts(product, limit = 4) {
  if (!isLiveBackend || !product) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*, categories ( slug, name_ar )')
    .eq('category_id', product.categoryId)
    .neq('id', product.id)
    .order('is_bestseller', { ascending: false })
    .order('rating', { ascending: false })
    .limit(limit);
  if (error) throw new ApiError('تعذّر تحميل المنتجات المقترحة.', error.code);
  return (data || []).map(mapProductRow);
}

export async function subscribeNewsletter(email) {
  const cleanEmail = normalize(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    throw new ApiError('يرجى إدخال بريد إلكتروني صحيح.', 'INVALID_EMAIL');
  }
  requireBackend();
  const { error } = await supabase.from('newsletter_subscribers').insert({ email: cleanEmail, source: 'website' });
  if (error) {
    if (error.code === '23505') throw new ApiError('هذا البريد مشترك معنا بالفعل.', 'ALREADY_SUBSCRIBED');
    throw new ApiError('تعذّر إتمام الاشتراك، يرجى المحاولة لاحقاً.', error.code);
  }
  return { id: createId(), email: cleanEmail, createdAt: new Date().toISOString() };
}

export async function createOrder(payload) {
  requireBackend();
  const record = {
    id: payload.id || createId(),
    orderNumber: payload.orderNumber || generateOrderNumber(),
    userId: payload.userId ?? null,
    customerName: payload.customerName?.trim() || '',
    customerEmail: normalize(payload.customerEmail || ''),
    customerPhone: (payload.customerPhone || '').trim(),
    city: (payload.city || '').trim(),
    address: (payload.address || '').trim(),
    notes: (payload.notes || '').trim(),
    items: Array.isArray(payload.items) ? payload.items : [],
    subtotal: round2(payload.subtotal),
    shippingCost: round2(payload.shippingCost),
    discount: round2(payload.discount),
    total: round2(payload.total),
    promoCode: payload.promoCode ? normalize(payload.promoCode).toUpperCase() : null,
    paymentMethod: payload.paymentMethod || 'cod',
    shippingMethod: payload.shippingMethod || 'standard',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  const { error } = await supabase.from('orders').insert({
    id: record.id,
    order_number: record.orderNumber,
    user_id: record.userId,
    customer_name: record.customerName,
    customer_email: record.customerEmail,
    customer_phone: record.customerPhone,
    city: record.city,
    address: record.address,
    notes: record.notes,
    items: record.items,
    subtotal: record.subtotal,
    shipping_cost: record.shippingCost,
    discount: record.discount,
    total: record.total,
    promo_code: record.promoCode,
    payment_method: record.paymentMethod,
    shipping_method: record.shippingMethod,
    status: record.status,
  });
  if (error) throw new ApiError('تعذّر إرسال الطلب، يرجى المحاولة مرة أخرى.', error.code);
  saveLastOrder(record);
  return record;
}

export async function getLastOrder() {
  return readLastOrder();
}

export async function getRemoteCart(userId) {
  if (!isLiveBackend || !userId) return [];
  const { data, error } = await supabase.from('cart_items').select('*').eq('user_id', userId).order('created_at');
  if (error) throw new ApiError('تعذّر تحميل السلة.', error.code);
  return data || [];
}

export async function saveRemoteCart(userId, items) {
  if (!isLiveBackend || !userId) return;
  const rows = items.map((item) => ({ user_id: userId, product_id: item.productId, variant_id: item.variantId || 'default', quantity: item.quantity }));
  const { error: deleteError } = await supabase.from('cart_items').delete().eq('user_id', userId);
  if (deleteError) throw new ApiError('تعذّر مزامنة السلة.', deleteError.code);
  if (rows.length) {
    const { error: insertError } = await supabase.from('cart_items').insert(rows);
    if (insertError) throw new ApiError('تعذّر مزامنة السلة.', insertError.code);
  }
}

export { isLiveBackend };
