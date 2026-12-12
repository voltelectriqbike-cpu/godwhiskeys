'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CategoryFaq } from '@/data/whiskey';

interface FaqAccordionProps {
  faqs: CategoryFaq[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DDD4C7] border border-[#DDD4C7] bg-white">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#FAF8F5]"
            >
              <span className="font-serif text-lg font-semibold text-[#121110]">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#6A6056] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#4A433C]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
