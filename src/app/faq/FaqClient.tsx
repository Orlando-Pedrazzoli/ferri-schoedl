'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { FaqAccordion } from '@/components/FaqAccordion';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqClientProps {
  faqItems: FaqItem[];
}

export function FaqClient({ faqItems }: FaqClientProps) {
  return (
    <section className='pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-32'>
      <div className='mx-auto max-w-3xl px-4 sm:px-6 lg:px-8'>
        <SectionHeading
          as='h1'
          label='Dúvidas frequentes'
          title='Perguntas frequentes'
          description='Respostas para as principais dúvidas sobre nossos serviços e formas de atuação.'
        />

        <FaqAccordion items={faqItems} />

        <Reveal className='mt-12 text-center sm:mt-14'>
          <p className='mb-4 text-base text-txt-muted'>
            Não encontrou o que procurava?
          </p>
          <Link
            href='/contato'
            className='group inline-flex items-center gap-2 bg-gold-500 px-6 py-3 text-[13px] font-medium uppercase tracking-[2px] text-navy-950 transition-all duration-300 hover:bg-gold-400 sm:px-8 sm:py-3.5'
          >
            Entre em contato
            <ArrowRight
              size={14}
              className='transition-transform group-hover:translate-x-1'
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
