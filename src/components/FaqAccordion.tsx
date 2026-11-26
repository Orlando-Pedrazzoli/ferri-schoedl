'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqAccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqAccordionItem[];
}

/**
 * Answers stay in the DOM when collapsed (`hidden`), so the HTML Google
 * reads matches the FAQPage JSON-LD. Removing them on close would make
 * the structured data ineligible.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className='space-y-3'>
      {items.map((item, i) => {
        const isOpen = openIndex === i;

        return (
          <div
            key={item.question}
            className='border border-gold-500/8 bg-navy-800/20 transition-colors hover:border-gold-500/15'
          >
            <button
              type='button'
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              className='flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6'
            >
              <h3 className='font-[family-name:var(--font-cormorant)] text-lg text-cream-100'>
                {item.question}
              </h3>
              <ChevronDown
                size={18}
                className={`shrink-0 text-gold-500 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              hidden={!isOpen}
              className='border-t border-gold-500/8 px-5 pb-5 pt-4 sm:px-6 sm:pb-6'
            >
              <p className='text-sm leading-relaxed text-txt-muted'>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
