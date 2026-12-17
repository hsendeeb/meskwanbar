export default function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignment = align === 'start' ? 'items-start text-start' : 'items-center text-center';
  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-terracotta-700"><span className="h-px w-7 bg-terracotta-400" />{eyebrow}</p>}
      <h2 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-sm leading-8 text-stone-700 sm:text-[15px]">{description}</p>}
    </div>
  );
}
