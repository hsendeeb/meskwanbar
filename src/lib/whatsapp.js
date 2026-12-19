import { PAYMENT_METHODS, WHATSAPP_NUMBER } from './constants';
import { formatNumber, formatPrice } from './format';

/** Build the order details message sent to the store's WhatsApp number. */
export function buildOrderWhatsAppMessage(order) {
  const paymentLabel =
    PAYMENT_METHODS.find((method) => method.id === order.paymentMethod)?.title || 'الدفع عند الاستلام';

  const lines = [
    '*طلب جديد من مسك وعنبر*',
    `رقم الطلب: ${order.orderNumber}`,
    '',
    '*بيانات التوصيل*',
    `الاسم: ${order.customerName}`,
    `رقم الجوال: ${order.customerPhone}`,
    `المدينة: ${order.city}`,
    `العنوان: ${order.address}`,
  ];
  if (order.notes) lines.push(`ملاحظات: ${order.notes}`);

  lines.push('', '*المنتجات*');
  for (const item of order.items) {
    const variant = item.variantLabel ? ` (${item.variantLabel})` : '';
    lines.push(
      `• ${item.nameAr}${variant} × ${formatNumber(item.quantity)} — ${formatPrice(item.price * item.quantity)}`
    );
    if (item.imageUrl) lines.push(`صورة المنتج: ${item.imageUrl}`);
  }

  lines.push(
    '',
    '*ملخص الطلب*',
    `المجموع: ${formatPrice(order.total)}`,
    `طريقة الدفع: ${paymentLabel}`
  );

  return lines.join('\n');
}

/** Build a wa.me link addressed to the store with the order message prefilled. */
export function buildOrderWhatsAppUrl(order) {
  const message = buildOrderWhatsAppMessage(order);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
