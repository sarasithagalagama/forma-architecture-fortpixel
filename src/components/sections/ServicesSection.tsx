'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { Reveal } from '@/components/motion/Reveal';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section className="bg-[#F3EFE9] py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="mb-16 md:mb-20">
          <p className="label-editorial text-[#796854] mb-4">02 / What We Do</p>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-tight text-[#26241F] max-w-3xl">
            From the first idea to the smallest detail.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Interactive Service List */}
          <div className="lg:col-span-7 border-t border-[#D6C5B1]">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={service.id} className="border-b border-[#D6C5B1]">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full py-7 text-left flex items-baseline justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26241F]"
                  >
                    <div className="flex items-baseline gap-4 md:gap-6">
                      <span className="text-xs tracking-[0.16em] text-[#796854]">
                        {service.number}
                      </span>
                      <span
                        className={`font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-tight transition-colors ${
                          isActive ? 'text-[#26241F]' : 'text-[#26241F]/50 group-hover:text-[#26241F]'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isActive ? 'translate-x-0 text-[#26241F]' : '-translate-x-2 opacity-0 group-hover:opacity-60'
                      }`}
                    />
                  </button>

                  {/* Expandable Description (always visible for active, smooth on mobile & desktop) */}
                  {isActive && (
                    <div className="pb-7 pl-0 md:pl-10 pr-4">
                      <p className="text-base leading-relaxed text-[#26241F]/80 max-w-xl">
                        {service.shortDescription}
                      </p>
                      <div className="mt-4 lg:hidden relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#D6C5B1]/30">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="100vw"
                          className="object-cover"
                        />
                      </div>
                      <Link
                        href="/services"
                        className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#484936] hover:text-[#26241F] transition-colors"
                      >
                        <span>Explore Discipline</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Accompanying Photography */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#D6C5B1]/30">
              <Image
                key={activeService.image}
                src={activeService.image}
                alt={activeService.imageAlt}
                fill
                sizes="40vw"
                className="object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
