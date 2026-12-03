'use client';

import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';

const STAGES = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding people, context, lifestyle and project ambitions.',
  },
  {
    number: '02',
    title: 'Conceptualize',
    description: 'Exploring spatial relationships, architectural ideas and material direction.',
  },
  {
    number: '03',
    title: 'Refine',
    description: 'Developing the design through considered details, visualizations and technical exploration.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Translating a cohesive design vision into a clear project delivery framework.',
  },
];

export function ProcessSection() {
  return (
    <section className="bg-[#EFE9DF] py-24 md:py-36 border-y border-[#D6C5B1]/70">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20 md:mb-28">
          <Reveal className="lg:col-span-7">
            <p className="label-editorial text-[#796854] mb-4">03 / Methodology</p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-tight text-[#26241F]">
              Thoughtfully designed.
              <br />
              Carefully considered.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#D6C5B1]/30">
              <Image
                src="/images/studio/studio-intro.webp"
                alt="Architectural studio table with natural stone and timber material samples"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {STAGES.map((stage, idx) => (
            <Reveal key={stage.number} delay={idx * 0.08} className="border-t border-[#796854]/40 pt-8">
              <span className="font-serif text-5xl md:text-6xl leading-none text-[#AA9784] block">
                {stage.number}
              </span>
              <h3 className="mt-6 font-serif text-2xl md:text-3xl text-[#26241F]">{stage.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#26241F]/80">{stage.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
