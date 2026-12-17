import { ArrowLeft, ArrowRight, Check, CheckCircle2, LoaderCircle, LockKeyhole, MapPin, PackageCheck, ShoppingBag, Tag, Truck, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductVisual from '../components/ProductVisual';
import { useCart } from '../context/CartContext';
import { LEBANESE_CITIES, PAYMENT_METHODS, SHIPPING_METHODS } from '../lib/constants';
import { formatNumber, formatPrice } from '../lib/format';
import { createOrder, isLiveBackend, validatePromoCode } from '../services/api';

const initialForm = {
  customerName: '',
  customerEmail: '',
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
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [promoInput, setPromoInput] = useState('');
  const [promo, setPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState('');
  const [promoLoading, setPromoLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(location.state?.order || null);

  const shipping = useMemo(() => {
    const method = SHIPPING_METHODS.find((item) => item.id === shippingMethod) || SHIPPING_METHODS[0];
    return subtotal >= method.freeFrom ? 0 : method.cost;
  }, [shippingMethod, subtotal]);
  const discount = promo ? Math.round(subtotal * promo.percent) / 100 : 0;
  const total = Math.max(0, subtotal + shipping - discount);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitError('');
  };

  const applyPromo = async () => {
    setPromoLoading(true);
    setPromoMessage('');
    try {
      const result = await validatePromoCode(promoInput);
      setPromo(result);
      setPromoInput(result.code);
      setPromoMessage(result.label);
    } catch (error) {
      setPromo(null);
      setPromoMessage(error.message);
    } finally {
      setPromoLoading(false);
    }
  };

  const validate = () => {
    const next = {};
    if (form.customerName.trim().length < 3) next.customerName = 'يرجى إدخال الاسم الكامل.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.customerEmail.trim())) next.customerEmail = 'يرجى إدخال بريد إلكتروني صحيح.';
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
        shippingCost: shipping,
        discount,
        total,
        promoCode: promo?.code || null,
        paymentMethod,
        shippingMethod,
      });
      setOrder(result);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-stone-700">وصل طلبك بنجاح. سنرسل تفاصيله وتحديثات الشحن إلى <span dir="ltr" className="font-semibold text-charcoal">{order.customerEmail}</span>.</p>
          </div>
          <div className="surface-card mt-10 overflow-hidden">
            <div className="grid gap-4 border-b border-line bg-sage-50 p-6 sm:grid-cols-2 sm:p-8">
              <div><p className="text-xs text-stone-700">رقم الطلب</p><p dir="ltr" className="mt-2 text-right font-extrabold text-teal-800">{order.orderNumber}</p></div>
              <div><p className="text-xs text-stone-700">الإجمالي</p><p className="mt-2 font-extrabold text-teal-800">{formatPrice(order.total)}</p></div>
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="font-sans text-sm font-extrabold">ملخص الطلب</h2>
              <div className="mt-5 divide-y divide-line">
                {order.items.map((item) => <div key={item.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"><div><p className="font-display text-xl font-bold">{item.nameAr}</p><p className="mt-1 text-xs text-stone-700">{item.variantLabel && `${item.variantLabel} · `}الكمية: {formatNumber(item.quantity)}</p></div><span className="shrink-0 text-sm font-bold">{formatPrice(item.price * item.quantity)}</span></div>)}
              </div>
              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-xs">
                <div className="flex justify-between"><dt className="text-stone-700">المجموع الفرعي</dt><dd>{formatPrice(order.subtotal)}</dd></div>
                {order.discount > 0 && <div className="flex justify-between text-teal-700"><dt>الخصم {order.promoCode && `(${order.promoCode})`}</dt><dd>- {formatPrice(order.discount)}</dd></div>}
                <div className="flex justify-between"><dt className="text-stone-700">{shippingLabel}</dt><dd>{order.shippingCost ? formatPrice(order.shippingCost) : 'مجاني'}</dd></div>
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
        <p className="mt-4 max-w-md text-sm leading-8 text-stone-700">أضف ما تحب إلى السلة أولاً، ثم عد هنا لإدخال عنوانك واختيار طريقة الشحن والدفع.</p>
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
            <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-teal-700"><MapPin size={19} /></span><div><p className="text-[10px] font-bold text-sage-600">١</p><h2 id="delivery-details" className="font-sans text-lg font-extrabold">بيانات التوصيل</h2></div></div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2"><label htmlFor="customerName" className="field-label">الاسم الكامل *</label><input id="customerName" name="customerName" value={form.customerName} onChange={updateField} className={`field ${errors.customerName ? 'field-error' : ''}`} autoComplete="name" placeholder="الاسم كما تفضّل ظهوره في الطلب" aria-invalid={Boolean(errors.customerName)} /><FieldError message={errors.customerName} /></div>
              <div><label htmlFor="customerEmail" className="field-label">البريد الإلكتروني *</label><input id="customerEmail" name="customerEmail" type="email" dir="ltr" value={form.customerEmail} onChange={updateField} className={`field text-left ${errors.customerEmail ? 'field-error' : ''}`} autoComplete="email" placeholder="name@example.com" aria-invalid={Boolean(errors.customerEmail)} /><FieldError message={errors.customerEmail} /></div>
              <div><label htmlFor="customerPhone" className="field-label">رقم الجوال *</label><input id="customerPhone" name="customerPhone" type="tel" dir="ltr" value={form.customerPhone} onChange={updateField} className={`field text-left ${errors.customerPhone ? 'field-error' : ''}`} autoComplete="tel" inputMode="tel" placeholder="03 059 524" aria-invalid={Boolean(errors.customerPhone)} /><FieldError message={errors.customerPhone} /></div>
              <div><label htmlFor="city" className="field-label">المدينة *</label><select id="city" name="city" value={form.city} onChange={updateField} className={`field ${errors.city ? 'field-error' : ''}`} autoComplete="address-level2" aria-invalid={Boolean(errors.city)}><option value="">اختر المدينة</option>{LEBANESE_CITIES.map((city) => <option key={city} value={city}>{city}</option>)}</select><FieldError message={errors.city} /></div>
              <div><label htmlFor="address" className="field-label">العنوان بالتفصيل *</label><input id="address" name="address" value={form.address} onChange={updateField} className={`field ${errors.address ? 'field-error' : ''}`} autoComplete="street-address" placeholder="الحي، الشارع، رقم المبنى" aria-invalid={Boolean(errors.address)} /><FieldError message={errors.address} /></div>
              <div className="sm:col-span-2"><label htmlFor="notes" className="field-label">ملاحظات للطلب <span className="font-normal text-stone">(اختياري)</span></label><textarea id="notes" name="notes" value={form.notes} onChange={updateField} className="field min-h-24 resize-y" placeholder="علامة مميزة قرب العنوان، أو ملاحظة خاصة بالتغليف..." maxLength={500} /></div>
            </div>
          </section>

          <section className="surface-card p-5 sm:p-7" aria-labelledby="shipping-options">
            <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-teal-700"><Truck size={19} /></span><div><p className="text-[10px] font-bold text-sage-600">٢</p><h2 id="shipping-options" className="font-sans text-lg font-extrabold">طريقة الشحن</h2></div></div>
            <div className="grid gap-3 sm:grid-cols-2">{SHIPPING_METHODS.map((method) => { const cost = subtotal >= method.freeFrom ? 0 : method.cost; return <label key={method.id} className={`cursor-pointer rounded-xl border p-4 transition-all ${shippingMethod === method.id ? 'border-teal-700 bg-sage-50 ring-1 ring-teal-700' : 'border-line bg-cream hover:border-sage-300'}`}><input type="radio" name="shipping" value={method.id} checked={shippingMethod === method.id} onChange={() => setShippingMethod(method.id)} className="sr-only" /><span className="flex items-start justify-between gap-3"><span><strong className="block text-sm">{method.title}</strong><span className="mt-1 block text-[11px] leading-5 text-stone-700">{method.description}</span></span><span className="shrink-0 text-xs font-extrabold text-teal-700">{cost ? formatPrice(cost) : 'مجاني'}</span></span></label>; })}</div>
          </section>

          <section className="surface-card p-5 sm:p-7" aria-labelledby="payment-options">
            <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-teal-700"><LockKeyhole size={19} /></span><div><p className="text-[10px] font-bold text-sage-600">٣</p><h2 id="payment-options" className="font-sans text-lg font-extrabold">طريقة الدفع</h2></div></div>
            <div className="space-y-3">{PAYMENT_METHODS.map((method) => <label key={method.id} className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${paymentMethod === method.id ? 'border-teal-700 bg-sage-50 ring-1 ring-teal-700' : 'border-line bg-cream hover:border-sage-300'}`}><input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} className="h-4 w-4 accent-teal-700" /><span><strong className="block text-sm">{method.title}</strong><span className="mt-1 block text-[11px] leading-5 text-stone-700">{method.description}</span></span></label>)}</div>
          </section>
        </div>

        <aside className="surface-card overflow-hidden lg:sticky lg:top-28" aria-labelledby="order-summary">
          <div className="border-b border-line bg-sage-50 px-5 py-5"><h2 id="order-summary" className="font-sans text-base font-extrabold">ملخص طلبك</h2><p className="mt-1 text-[11px] text-stone-700">{formatNumber(items.length)} {items.length === 1 ? 'صنف' : 'أصناف'}</p></div>
          <div className="max-h-80 overflow-y-auto px-5">{items.map((item) => <div key={item.key} className="flex gap-3 border-b border-line py-4 last:border-0"><ProductVisual src={item.imageUrl} alt={item.nameAr} className="h-16 w-14 shrink-0 rounded-lg" /><div className="min-w-0 flex-1"><p className="truncate font-display text-lg font-bold">{item.nameAr}</p><p className="mt-1 text-[10px] text-stone-700">{item.variantLabel && `${item.variantLabel} · `}الكمية {formatNumber(item.quantity)}</p></div><span className="shrink-0 text-xs font-bold">{formatPrice(item.price * item.quantity)}</span></div>)}</div>
          <div className="border-t border-line p-5">
            <div className="flex gap-2"><label htmlFor="promo-code" className="sr-only">كود الخصم</label><div className="relative flex-1"><Tag size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone" /><input id="promo-code" dir="ltr" value={promoInput} onChange={(event) => { setPromoInput(event.target.value.toUpperCase()); setPromoMessage(''); }} className="field h-11 py-0 pl-3 pr-9 text-left text-xs uppercase" placeholder="PROMO CODE" disabled={Boolean(promo)} /></div>{promo ? <button type="button" onClick={() => { setPromo(null); setPromoInput(''); setPromoMessage(''); }} className="btn-outline h-11 px-3" aria-label="إزالة كود الخصم"><X size={16} /></button> : <button type="button" onClick={applyPromo} disabled={promoLoading || !promoInput.trim()} className="btn-soft h-11 px-4 text-xs">{promoLoading ? <LoaderCircle size={16} className="animate-spin" /> : 'تطبيق'}</button>}</div>
            {promoMessage && <p className={`mt-2 flex items-center gap-1 text-[11px] font-semibold ${promo ? 'text-teal-700' : 'text-terracotta-700'}`} aria-live="polite">{promo && <Check size={13} />}{promoMessage}</p>}
            <dl className="mt-6 space-y-3 text-xs"><div className="flex justify-between"><dt className="text-stone-700">المجموع الفرعي</dt><dd className="font-bold">{formatPrice(subtotal)}</dd></div>{discount > 0 && <div className="flex justify-between font-bold text-teal-700"><dt>الخصم ({promo.code})</dt><dd>- {formatPrice(discount)}</dd></div>}<div className="flex justify-between"><dt className="text-stone-700">الشحن</dt><dd className="font-bold">{shipping ? formatPrice(shipping) : 'مجاني'}</dd></div><div className="flex items-baseline justify-between border-t border-line pt-4"><dt className="text-sm font-extrabold">الإجمالي</dt><dd className="text-xl font-extrabold text-teal-800">{formatPrice(total)}</dd></div></dl>
            <p className="mt-2 text-left text-[10px] text-stone-700">شامل ضريبة القيمة المضافة</p>
            {submitError && <div className="mt-5 rounded-xl bg-terracotta-50 px-4 py-3 text-xs font-semibold leading-6 text-terracotta-800" role="alert">{submitError}</div>}
            <button type="submit" className="btn-primary btn-lg mt-6 w-full" disabled={submitting || !isLiveBackend}>{submitting ? <LoaderCircle size={19} className="animate-spin" /> : <PackageCheck size={19} />}{submitting ? 'جارٍ إرسال الطلب...' : 'تأكيد الطلب'}</button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-stone-700"><LockKeyhole size={12} /> بإتمام الطلب أنت توافق على بيانات الشحن والدفع المختارة.</p>
          </div>
        </aside>
      </form>
    </section>
  );
}
