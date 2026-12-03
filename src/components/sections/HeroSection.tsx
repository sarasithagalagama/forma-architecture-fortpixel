'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#26241F] text-[#F3EFE9]">
      {/* Desktop Hero Image */}
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 hidden md:block"
      >
        <Image
          src="/images/hero/hero-desktop.webp"
          alt="Sunlit contemporary interior with limewashed walls, sculptural stone console, and organic branch arrangement"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Mobile Hero Image */}
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 block md:hidden"
      >
        <Image
          src="/images/hero/hero-mobile.webp"
          alt="Portrait view of sunlit contemporary interior with warm plaster walls and sculptural stone"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Subtle atmospheric gradient for central text legibility without darkening the photograph */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#26241F]/25 via-[#26241F]/20 to-[#26241F]/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(38,36,31,0.28)_0%,rgba(38,36,31,0)_68%)]"
        aria-hidden="true"
      />

      {/* Central Editorial Composition */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-center">
        <div className="overflow-hidden">
          <motion.h1
            initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[19vw] sm:text-[17vw] md:text-[15.5vw] leading-[0.86] tracking-[0.08em] pl-[0.08em] text-[#F3EFE9] select-none"
          >
            FORMA
          </motion.h1>
        </div>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 md:mt-4 label-editorial text-[10px] md:text-[11px] text-[#F3EFE9]/90"
        >
          Architecture &amp; Interiors
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 md:mt-3 font-serif text-lg sm:text-xl md:text-2xl text-[#F3EFE9]/95 max-w-xs sm:max-w-md"
        >
          Spaces designed for the way we live.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 md:mt-7"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#484936] px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase text-[#F3EFE9] transition-all duration-300 hover:bg-[#26241F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EFE9]"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Editorial Metadata & Discreet Scroll Indicator */}
      <div className="absolute bottom-0 left-0 right-0 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-[#F3EFE9]/80">
        <span>00 / Stillness &amp; Light</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-1.5"
          aria-hidden="true"
        >
          <span className="hidden sm:inline">Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 opacity-80" />
        </motion.span>
      </div>
    </section>
  );
}
