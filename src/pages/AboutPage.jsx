import { ArrowLeft, Eye, HeartHandshake, Leaf, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter';
import SectionHeading from '../components/SectionHeading';
import { formatNumber } from '../lib/format';

const principles = [
  { icon: Eye, title: 'الوضوح أولاً', text: 'نكتب المكونات وطريقة الاستخدام والتفاصيل المهمة بلغة سهلة، لأن الاختيار الواثق يبدأ بالمعرفة.' },
  { icon: HeartHandshake, title: 'عناية في كل خطوة', text: 'من اختيار المنتج وتقديمه إلى تغليف الطلب، نتعامل مع كل تفصيلة باعتبارها جزءاً من تجربتك.' },
  { icon: PackageCheck, title: 'جمال له غرض', text: 'نحب التصميم الهادئ الذي يسعد العين، لكننا نهتم بنفس القدر بسهولة الاستخدام وحماية ما بداخله.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-sage-50">
        <div className="container py-20 text-center sm:py-28">
          <Leaf size={38} strokeWidth={1.2} className="mx-auto mb-6 text-teal-600" />
          <p className="text-xs font-bold tracking-[0.18em] text-terracotta-700">حكايتنا</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-5xl font-bold leading-[1.35] sm:text-6xl">مسك و عنبر مساحة صغيرة<br />لعناية أكثر حضوراً</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-9 text-stone-700">بدأت الفكرة من سؤال بسيط: كيف يمكن للأشياء التي نستخدمها كل يوم أن تكون أجمل، أوضح، وأقرب إلى الطبيعة؟</p>
        </div>
      </section>

      <section className="container py-20 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div><p className="text-xs font-bold tracking-[0.15em] text-terracotta-700">لماذا مسك و عنبر؟</p><h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">لأن العناية تبدأ من تفصيلة صغيرة</h2></div>
          <div className="space-y-5 text-[15px] leading-9 text-stone-700">
            <p>مسك و عنبر ليست مجرد رف لمنتجات العناية. هي دعوة لأن نتمهّل قليلاً، وننتبه لما نختاره، ونصنع من الروتين اليومي لحظة نحبها.</p>
            <p>نهتم بالرائحة التي ترافقك، وملمس الصابون بين يديك، والمكونات التي تقرؤها على العبوة. ونهتم أيضاً بالسؤال الذي يأتي بعد الشراء: هل كانت التجربة سهلة؟ هل وصل كل شيء كما توقعت؟</p>
            <p>لهذا نبني المتجر حول معلومات صادقة، واختيارات يمكن شرحها، وخدمة قريبة. مجموعتك أنت من يشكّلها؛ ونحن صممنا المكان الذي تحكي فيه قصتها.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="ما نؤمن به" title="مبادئ لا تتغير" description="ثلاثة معايير نعود إليها في كل قرار، من المحتوى إلى التغليف." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="rounded-2xl border border-line bg-sand p-7 sm:p-8">
                <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-100 text-teal-700"><Icon size={22} strokeWidth={1.5} /></span><span className="font-display text-4xl text-sage-200">{formatNumber(index + 1)}</span></div>
                <h3 className="mt-7 text-3xl font-bold">{title}</h3>
                <p className="mt-4 text-sm leading-8 text-stone-700">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20 text-center sm:py-24">
        <p className="font-display text-4xl font-bold leading-relaxed text-teal-800 sm:text-5xl">«الأشياء البسيطة، حين تُصنع بعناية،<br className="hidden sm:block" /> تصبح جزءاً جميلاً من يومنا.»</p>
        <Link to="/shop" className="btn-primary btn-lg mt-8">اكتشف المتجر <ArrowLeft size={18} /></Link>
      </section>
      <Newsletter />
    </>
  );
}
