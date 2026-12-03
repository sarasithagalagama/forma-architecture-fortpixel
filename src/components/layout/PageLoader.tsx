'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export function PageLoader() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const hasSeen = sessionStorage.getItem('forma_loader_seen');
    if (!hasSeen) {
      setVisible(true);
      sessionStorage.setItem('forma_loader_seen', '1');
      const timer = setTimeout(() => {
        setVisible(false);
      }, 1350);
      return () => clearTimeout(timer);
    }
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F3EFE9] text-[#26241F]"
          aria-hidden="true"
        >
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-5xl tracking-[0.18em] uppercase"
            >
              FORMA
            </motion.div>
          </div>
          <div className="mt-4 h-[1px] w-28 overflow-hidden bg-[#D6C5B1]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-[#26241F]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
