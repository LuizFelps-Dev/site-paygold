import { useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { defaultWaLink } from '../utils/whatsapp';

/** Única ilha React do botão flutuante. */
export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(false);

  return (
    <LazyMotion features={domAnimation}>
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-7 sm:right-7">
        <AnimatePresence>
          {tooltip && (
            <m.span
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.18 }}
              className="hidden rounded-xl border border-white/10 bg-ink-800/95 px-3 py-2 text-xs font-medium text-white shadow-card backdrop-blur sm:block"
            >
              Fale com a gente agora
            </m.span>
          )}
        </AnimatePresence>

        <m.a
          href={defaultWaLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir conversa no WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.6 }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          onMouseEnter={() => setTooltip(true)}
          onMouseLeave={() => setTooltip(false)}
          onFocus={() => setTooltip(true)}
          onBlur={() => setTooltip(false)}
          className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-[0_10px_35px_-6px_rgba(37,211,102,0.65)] outline-none ring-offset-2 ring-offset-ink-950 focus-visible:ring-2 focus-visible:ring-white"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" aria-hidden="true" />
          <MessageCircle className="relative h-7 w-7 text-[#062c17]" fill="currentColor" strokeWidth={1.5} />
          <ArrowUpRight className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-white p-0.5 text-[#062c17]" />
        </m.a>
      </div>
    </LazyMotion>
  );
}
