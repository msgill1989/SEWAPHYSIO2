import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFAQ } from '../data/services';

interface FAQAccordionProps {
  items: ServiceFAQ[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#123F46]/12 border-y border-[#123F46]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167C80]"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#123F46]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#167C80] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-[#263238]/85 text-sm sm:text-base leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
