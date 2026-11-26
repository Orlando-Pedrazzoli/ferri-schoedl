import { Reveal } from './Reveal';

interface Props {
  label: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  as?: 'h1' | 'h2';
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  as = 'h2',
}: Props) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const lineMargin = align === 'center' ? 'mx-auto' : '';
  const Heading = as;

  return (
    <Reveal className={`mb-12 sm:mb-16 ${alignClass}`}>
      <p className='mb-3 text-xs font-medium uppercase tracking-[3px] text-gold-500'>
        {label}
      </p>
      <Heading className='font-[family-name:var(--font-cormorant)] text-2xl font-normal text-cream-100 sm:text-3xl md:text-4xl'>
        {title}
      </Heading>
      <div className={`mt-4 h-px w-12 bg-gold-500/40 ${lineMargin}`} />
      {description && (
        <p className='mx-auto mt-6 max-w-2xl text-base leading-relaxed text-txt-muted'>
          {description}
        </p>
      )}
    </Reveal>
  );
}
