import { ArrowLeft, Check, LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { subscribeNewsletter } from '../services/api';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setMessage('أهلاً بك في رسائل مسك و عنبر. سنكتب لك عندما يكون لدينا ما يستحق.');
      setEmail('');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  return (
    <section className="container pb-20 pt-4 sm:pb-24">
      <div className="rounded-2xl border border-sage-200 bg-sage-50 px-6 py-10 sm:px-12 lg:px-16 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">دع الطبيعة تصل إلى بريدك</h2>
            <p className="mt-4 max-w-lg text-sm leading-8 text-teal-800">نصائح للعناية، منتجات جديدة، وعروض مختارة. بلا رسائل مزعجة.</p>
          </div>
          <div>
            <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">البريد الإلكتروني</label>
              <input id="newsletter-email" type="email" dir="ltr" value={email} onChange={(event) => { setEmail(event.target.value); setStatus('idle'); setMessage(''); }} className="field h-14 flex-1 text-left" placeholder="name@example.com" autoComplete="email" required aria-describedby="newsletter-message" />
              <button type="submit" className="btn-primary h-14 shrink-0 px-7" disabled={status === 'loading' || !email.trim()}>
                {status === 'loading' ? <LoaderCircle size={18} className="animate-spin" /> : status === 'success' ? <Check size={18} /> : <ArrowLeft size={18} />}
                اشترك الآن
              </button>
            </form>
            <div id="newsletter-message" aria-live="polite">
              {message && <p className={`mt-3 text-xs font-semibold leading-6 ${status === 'error' ? 'text-terracotta-800' : 'text-teal-800'}`}>{message}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
