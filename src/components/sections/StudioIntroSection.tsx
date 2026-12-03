'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

const GALLERY_IMAGES = [
  {
    src: '/images/studio/gallery-01.webp',
    alt: 'Curved limewashed plaster staircase in soft natural light',
    className: 'h-[260px] md:h-[380px] md:mt-14 rounded-[20px]',
  },
  {
    src: '/images/studio/gallery-02.webp',
    alt: 'Sculptural travertine basin against a warm textured plaster wall',
    className: 'h-[320px] md:h-[460px] rounded-[24px]',
  },
  {
    src: '/images/studio/gallery-03.webp',
    alt: 'Curated architectural materials including limestone, natural oak, and linen',
    className: 'h-[240px] md:h-[310px] md:mt-24 rounded-[18px]',
  },
  {
    src: '/images/studio/gallery-04.webp',
    alt: 'Soft natural light falling across a carved travertine architectural detail',
    className: 'h-[300px] md:h-[410px] md:mt-6 rounded-[22px]',
  },
];

export function StudioIntroSection() {
  return (
    <section className="bg-[#F3EFE9] py-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Asymmetric Two-Column Intro */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-start">
          <Reveal className="md:col-span-6">
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-tight text-[#26241F]">
              Spaces with purpose.
              <br />
              Design with feeling.
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-5 md:col-start-8 flex flex-col items-start">
            <p className="text-base md:text-lg leading-relaxed text-[#26241F]/85">
              FORMA explores the relationship between architecture, interiors and everyday life.
              Through thoughtful design, natural materials and a sensitivity to place, we imagine
              spaces that feel quietly extraordinary.
            </p>
            <Link
              href="/studio"
              className="group mt-8 inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#26241F] border-b border-[#26241F]/40 pb-1.5 transition-colors hover:border-[#26241F]"
            >
              <span>Discover Our Studio</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Organic Varied-Height Gallery Inspired by Reference */}
        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-7 items-start">
          {GALLERY_IMAGES.map((img, idx) => (
            <Reveal key={img.src} delay={idx * 0.08} className="w-full">
              <div className={`relative w-full overflow-hidden bg-[#D6C5B1]/30 ${img.className}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
