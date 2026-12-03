'use client';

import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';

const PILLARS = [
  {
    title: 'Light',
    description:
      'Daylight is treated as a primary structural material—revealing volume, texture, and the quiet passage of time.',
  },
  {
    title: 'Material',
    description:
      'Honest stone, raw timber, limewash plaster, and unbleached linen chosen to age with warmth and permanence.',
  },
  {
    title: 'Place',
    description:
      'Every project responds to its climate, topography, and cultural context rather than imposing a fixed signature.',
  },
  {
    title: 'Human Experience',
    description:
      'Proportion, acoustics, and tactile detail calibrated to how a space feels to inhabit every day.',
  },
];

export function PhilosophySection() {
  return (
    <section className="bg-[#26241F] text-[#F3EFE9]">
      {/* Full-bleed Immersive Photography */}
      <div className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        <Image
          src="/images/hero/philosophy-light.webp"
          alt="Golden afternoon sunlight casting architectural shadows across a quiet limestone interior"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#26241F] via-[#26241F]/35 to-[#26241F]/30"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-end px-6 md:px-12 pb-16 md:pb-24">
          <Reveal>
            <h2 className="font-serif text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.04] tracking-tight text-[#F3EFE9] max-w-4xl">
              Good design is felt before it is understood.
            </h2>
          </Reveal>
        </div>
      </div>

      {/* Four Pillars */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 0.08} className="border-t border-[#796854]/50 pt-6">
              <span className="label-editorial text-[#AA9784]">0{idx + 1}</span>
              <h3 className="mt-3 font-serif text-2xl text-[#F3EFE9]">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D6C5B1]/85">{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
