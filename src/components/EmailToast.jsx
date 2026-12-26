import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { EMAIL } from '../data/portfolioData';

export default function EmailToast() {
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    let timer;

    const handleToast = (e) => {
      const msg = e.detail?.message || `Email copied: ${EMAIL}`;
      setToastMessage(msg);

      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setToastMessage(null);
      }, 2500); // Fades out after 2.5s
    };

    window.addEventListener('show-email-toast', handleToast);
    return () => {
      window.removeEventListener('show-email-toast', handleToast);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[10000] pointer-events-none flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0A0A0A]/95 border border-gold-500/40 shadow-gold-glow backdrop-blur-md"
        >
          <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0 border border-gold-400/50">
            <Check className="w-3 h-3 text-[#FFF1B8]" />
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#FFF1B8] tracking-wide select-none">
            {toastMessage}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

