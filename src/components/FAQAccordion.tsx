import { useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import type { FaqItem } from '../data/faq';

interface Props {
  items: FaqItem[];
  ctaHref: string;
}

/** Ilha React do accordion: hidrata só esta área da página. */
export default function FAQAccordion({ items, ctaHref }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <LazyMotion features={domAnimation}>
      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;

          return (
            <div
              key={item.question}
              className={`overflow-hidden rounded-2xl border transition-colors ${
                isOpen ? 'border-gold-400/40 bg-white/[0.05]' : 'border-white/[0.08] bg-ink-800/60'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="font-display text-sm font-semibold text-white sm:text-base">{item.question}</span>
                <m.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.22 }}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-gold-300"
                >
                  <ChevronDown className="h-4 w-4" />
                </m.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panelId}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6 sm:pb-6">{item.answer}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 transition-colors hover:text-gold-400"
      >
        <MessageCircle className="h-4 w-4" />
        Ainda com dúvida? Pergunte no WhatsApp
      </a>
    </LazyMotion>
  );
}
