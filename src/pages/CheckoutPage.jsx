import { ArrowLeft, ArrowRight, CheckCircle2, LoaderCircle, LockKeyhole, MapPin, ShoppingBag, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductVisual from '../components/ProductVisual';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { useCart } from '../context/CartContext';
import { DELIVERY_FEE_NOTE, LEBANESE_CITIES, PAYMENT_METHODS, SHIPPING_METHODS } from '../lib/constants';
import { formatNumber, formatPrice } from '../lib/format';
import { buildOrderWhatsAppUrl } from '../lib/whatsapp';
import { createOrder, isLiveBackend } from '../services/api';

const initialForm = {
  customerName: '',
  customerPhone: '',
  city: '',
  address: '',
  notes: '',
};

function FieldError({ message }) {
  return message ? <p className="field-error-text" role="alert">{message}</p> : null;
}

export default function CheckoutPage() {
  const location = useLocation();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(location.state?.order || null);

  const total = subtotal;

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitError('');
  };

  const validate = () => {
    const next = {};
    if (form.customerName.trim().length < 3) next.customerName = 'يرجى إدخال الاسم الكامل.';
    const phone = form.customerPhone.replace(/[\s()-]/g, '').replace(/^(?:\+961|961)/, '').replace(/^0/, '');
    if (!/^[1-9]\d{6,7}$/.test(phone)) next.customerPhone = 'أدخل رقم هاتف لبناني صحيح، مثل 03 059 524.';
    if (!form.city) next.city = 'يرجى اختيار المدينة.';
    if (form.address.trim().length < 10) next.address = 'أدخل الحي والشارع ورقم المبنى بتفصيل كافٍ.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    setSubmitError('');
    if (!validate()) {
      document.querySelector('.field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!items.length) return;
    setSubmitting(true);
    try {
      const result = await createOrder({
        ...form,
        items,
        subtotal,
        shippingCost: 0,
        discount: 0,
        total,
        promoCode: null,
        paymentMethod: 'cod',
        shippingMethod: 'standard',
      });
      setOrder(result);
      clearCart();
      window.location.assign(buildOrderWhatsAppUrl(result));
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    const shippingLabel = SHIPPING_METHODS.find((method) => method.id === order.shippingMethod)?.title || 'الشحن';
    const paymentLabel = PAYMENT_METHODS.find((method) => method.id === order.paymentMethod)?.title || order.paymentMethod;
    return (
      <section className="container py-12 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sage-100 text-teal-700"><CheckCircle2 size={38} strokeWidth={1.4} /></span>
            <p className="mt-6 text-xs font-bold tracking-[0.15em] text-terracotta-700">تم استلام طلبك</p>
            <h1 className="mt-3 text-5xl font-bold sm:text-6xl">شكراً لك، {order.customerName.split(' ')[0]}</h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-stone-700">وصل طلبك بنجاح. سنتواصل معك على <span dir="ltr" className="font-semibold text-charcoal">{order.customerPhone}</span> لتأكيد التفاصيل وموعد التوصيل.</p>
          </div>
          <div className="surface-card mt-10 overflow-hidden">
            <div className="grid gap-4 border-b border-line bg-sage-50 p-6 sm:grid-cols-2 sm:p-8">
              <div><p className="text-xs text-stone-700">رقم الطلب</p><p dir="ltr" className="mt-2 text-right font-extrabold text-teal-800">{order.orderNumber}</p></div>
              <div><p className="text-xs text-stone-700">الإجمالي</p><p className="mt-2 font-extrabold text-teal-800">{formatPrice(order.total)}</p></div>
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="font-sans text-sm font-extrabold">ملخص الطلب</h2>
              <div className="mt-5 divide-y divide-line">
                {order.items.map((item) => <div key={item.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"><div><p className="font-product text-xl font-bold">{item.nameAr}</p><p className="mt-1 text-xs text-stone-700">{item.variantLabel && `${item.variantLabel} · `}الكمية: {formatNumber(item.quantity)}</p></div><span className="shrink-0 text-sm font-bold">{formatPrice(item.price * item.quantity)}</span></div>)}
              </div>
              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-xs">
                <div className="flex justify-between"><dt className="text-stone-700">المجموع الفرعي</dt><dd>{formatPrice(order.subtotal)}</dd></div>
                {order.shippingCost > 0
                   ? <div className="flex justify-between"><dt className="text-stone-700">{shippingLabel}</dt><dd>{formatPrice(order.shippingCost)}</dd></div>
                   : <div className="flex justify-between gap-4"><dt className="text-stone-700">رسوم التوصيل</dt><dd className="text-left">تحددها شركة التوصيل</dd></div>}
                <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold"><dt>الإجمالي</dt><dd>{formatPrice(order.total)}</dd></div>
              </dl>
            </div>
            <div className="grid gap-5 border-t border-line bg-sand-50 px-6 py-6 text-xs leading-7 text-stone-700 sm:grid-cols-2 sm:px-8">
              <p className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-sage-600" /><span><strong className="block text-charcoal">عنوان التوصيل</strong>{order.city}، {order.address}</span></p>
              <p className="flex gap-3"><Truck size={18} className="mt-1 shrink-0 text-sage-600" /><span><strong className="block text-charcoal">الشحن والدفع</strong>{shippingLabel} · {paymentLabel}</span></p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/shop" className="btn-primary btn-md">متابعة التسوق <ArrowLeft size={17} /></Link><Link to="/" className="btn-outline btn-md">العودة للرئيسية</Link></div>
        </div>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-100 text-teal-700"><ShoppingBag size={31} strokeWidth={1.3} /></span>
        <h1 className="mt-6 text-5xl font-bold">لا يوجد طلب لإتمامه بعد</h1>
        <p className="mt-4 max-w-md text-sm leading-8 text-stone-700">أضف ما تحب إلى السلة أولاً، ثم عد هنا لإدخال عنوانك وتأكيد طلبك.</p>
        <Link to="/shop" className="btn-primary btn-md mt-7">الذهاب إلى المتجر <ArrowLeft size={17} /></Link>
      </section>
    );
  }

  return (
    <section className="container py-10 sm:py-14">
      <Link to="/shop" className="mb-7 inline-flex items-center gap-2 text-xs font-bold text-stone-700 hover:text-teal-700"><ArrowRight size={16} /> متابعة التسوق</Link>
      <div className="mb-10"><p className="text-xs font-bold tracking-[0.15em] text-terracotta-700">خطوة أخيرة</p><h1 className="mt-3 text-5xl font-bold sm:text-6xl">إتمام الطلب</h1><p className="mt-4 text-sm leading-7 text-stone-700">أدخل بياناتك بدقة لنتمكن من تجهيز طلبك وتوصيله.</p></div>

      {!isLiveBackend && <div className="mb-7 rounded-2xl border border-terracotta-200 bg-terracotta-50 px-5 py-4 text-xs leading-7 text-terracotta-800" role="status">واجهة الطلب جاهزة، لكن إرسال الطلب يتطلب ربط مشروع Supabase في ملف <span dir="ltr">.env</span> وتطبيق مخطط قاعدة البيانات.</div>}

      <form onSubmit={submitOrder} noValidate className="grid items-start gap-8 lg:grid-cols-[1fr_400px] xl:gap-12">
        <div className="space-y-6">
          <section className="surface-card p-5 sm:p-7" aria-labelledby="delivery-details">
            <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-teal-700"><MapPin size={19} /></span><div><h2 id="delivery-details" className="font-sans text-lg font-extrabold">بيانات التوصيل</h2></div></div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2"><label htmlFor="customerName" className="field-label">الاسم الكامل *</label><input id="customerName" name="customerName" value={form.customerName} onChange={updateField} className={`field ${errors.customerName ? 'field-error' : ''}`} autoComplete="name" placeholder="الاسم كما تفضّل ظهوره في الطلب" aria-invalid={Boolean(errors.customerName)} /><FieldError message={errors.customerName} /></div>
              <div><label htmlFor="customerPhone" className="field-label">رقم الجوال *</label><input id="customerPhone" name="customerPhone" type="tel" dir="ltr" value={form.customerPhone} onChange={updateField} className={`field text-left ${errors.customerPhone ? 'field-error' : ''}`} autoComplete="tel" inputMode="tel" placeholder="03 059 524" aria-invalid={Boolean(errors.customerPhone)} /><FieldError message={errors.customerPhone} /></div>
              <div><label htmlFor="city" className="field-label">المدينة *</label><select id="city" name="city" value={form.city} onChange={updateField} className={`field ${errors.city ? 'field-error' : ''}`} autoComplete="address-level2" aria-invalid={Boolean(errors.city)}><option value="">اختر المدينة</option>{LEBANESE_CITIES.map((city) => <option key={city} value={city}>{city}</option>)}</select><FieldError message={errors.city} /></div>
              <div><label htmlFor="address" className="field-label">العنوان بالتفصيل *</label><input id="address" name="address" value={form.address} onChange={updateField} className={`field ${errors.address ? 'field-error' : ''}`} autoComplete="street-address" placeholder="الحي، الشارع، رقم المبنى" aria-invalid={Boolean(errors.address)} /><FieldError message={errors.address} /></div>
              <div className="sm:col-span-2"><label htmlFor="notes" className="field-label">ملاحظات للطلب <span className="font-normal text-stone">(اختياري)</span></label><textarea id="notes" name="notes" value={form.notes} onChange={updateField} className="field min-h-24 resize-y" placeholder="علامة مميزة قرب العنوان، أو ملاحظة خاصة بالتغليف..." maxLength={500} /></div>
            </div>
          </section>

        </div>

        <aside className="surface-card overflow-hidden lg:sticky lg:top-28" aria-labelledby="order-summary">
          <div className="border-b border-line bg-sage-50 px-5 py-5"><h2 id="order-summary" className="font-sans text-base font-extrabold">ملخص طلبك</h2><p className="mt-1 text-[11px] text-stone-700">{formatNumber(items.length)} {items.length === 1 ? 'صنف' : 'أصناف'}</p></div>
          <div className="max-h-80 overflow-y-auto px-5">{items.map((item) => <div key={item.key} className="flex gap-3 border-b border-line py-4 last:border-0"><ProductVisual src={item.imageUrl} alt={item.nameAr} className="h-16 w-14 shrink-0 rounded-lg" /><div className="min-w-0 flex-1"><p className="truncate font-product text-lg font-bold">{item.nameAr}</p><p className="mt-1 text-[10px] text-stone-700">{item.variantLabel && `${item.variantLabel} · `}الكمية {formatNumber(item.quantity)}</p></div><span className="shrink-0 text-xs font-bold">{formatPrice(item.price * item.quantity)}</span></div>)}</div>
          <div className="border-t border-line p-5">
            <dl className="text-xs"><div className="flex items-baseline justify-between"><dt className="text-sm font-extrabold">المجموع</dt><dd className="text-xl font-extrabold text-teal-800">{formatPrice(total)}</dd></div></dl>
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-sage-50 px-3 py-2.5 text-[11px] font-semibold leading-6 text-teal-800"><Truck size={15} className="mt-1 shrink-0" />{DELIVERY_FEE_NOTE}</p>
            <p className="mt-2 text-left text-[10px] text-stone-700">شامل ضريبة القيمة المضافة</p>
            {submitError && <div className="mt-5 rounded-xl bg-terracotta-50 px-4 py-3 text-xs font-semibold leading-6 text-terracotta-800" role="alert">{submitError}</div>}
            <button type="submit" className="btn-primary btn-lg mt-6 w-full" disabled={submitting || !isLiveBackend}>{submitting ? <LoaderCircle size={19} className="animate-spin" /> : <WhatsAppIcon size={19} />}{submitting ? 'جارٍ تجهيز الطلب...' : 'إتمام الطلب عبر WhatsApp'}</button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-stone-700"><LockKeyhole size={12} /> الدفع عند الاستلام · بإتمام الطلب أنت توافق على بيانات التوصيل.</p>
          </div>
        </aside>
      </form>
    </section>
  );
}
