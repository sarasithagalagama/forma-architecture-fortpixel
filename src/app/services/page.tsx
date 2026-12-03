import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Architectural design, interior design, commercial & hospitality environments, and spatial planning by FORMA.',
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F3EFE9] text-[#26241F]">
      <section className="pt-36 md:pt-44 pb-16 md:pb-24 border-b border-[#D6C5B1]/70">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <p className="label-editorial text-[#796854] mb-4">Disciplines</p>
          <h1 className="font-serif text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-tight text-[#26241F] max-w-4xl">
            From the first idea to the smallest detail.
          </h1>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-[#26241F]/80 max-w-2xl">
            We offer an integrated architectural and interior design approach—guiding projects from
            early spatial strategy through material direction and conceptual visualization.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 space-y-24 md:space-y-36">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#D6C5B1]/30">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:col-start-7'}`}>
                  <span className="label-editorial text-[#796854]">{service.number}</span>
                  <h2 className="mt-3 font-serif text-3xl md:text-5xl text-[#26241F]">
                    {service.title}
                  </h2>
                  <p className="mt-6 text-base md:text-lg leading-relaxed text-[#26241F]/80">
                    {service.fullDescription}
                  </p>

                  <div className="mt-8 border-t border-[#D6C5B1] pt-6">
                    <span className="label-editorial text-[#796854] block mb-4">Focus Areas</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#26241F]/85">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#796854]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10">
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#26241F] border-b border-[#26241F]/40 pb-1.5"
                    >
                      <span>Discuss a Project</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ContactCtaSection />
    </div>
  );
}
