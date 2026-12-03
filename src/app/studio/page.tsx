import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';

export const metadata: Metadata = {
  title: 'Studio',
  description:
    'FORMA is an independent architecture and interior design studio exploring the relationship between space, material, light and human experience.',
};

const PRINCIPLES = [
  {
    title: 'Natural Materials',
    body: 'We favour limestone, travertine, raw oak, mineral limewash, and unbleached linen—materials that carry inherent warmth and age with grace.',
  },
  {
    title: 'Architecture & Interiors as One',
    body: 'Rather than treating structure and interior decoration as separate disciplines, we conceive spatial volume, joinery, and atmosphere together.',
  },
  {
    title: 'Human-Centred Scale',
    body: 'Every proportion is calibrated to how a space is lived in—balancing openness with moments of quiet intimacy.',
  },
  {
    title: 'Environmental Responsibility',
    body: 'Passive solar orientation, natural cross-ventilation, and durable local materials form the foundation of our design thinking.',
  },
];

export default function StudioPage() {
  return (
    <div className="bg-[#F3EFE9] text-[#26241F]">
      {/* Editorial Hero */}
      <section className="pt-36 md:pt-44 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <p className="label-editorial text-[#796854] mb-4">The Studio</p>
          <h1 className="font-serif text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-tight text-[#26241F] max-w-4xl">
            Architecture begins with understanding.
          </h1>

          <div className="relative mt-14 aspect-[16/9] w-full overflow-hidden bg-[#D6C5B1]/30">
            <Image
              src="/images/studio/studio-intro.webp"
              alt="Architectural studio table with natural stone and timber material samples in soft daylight"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      <section className="py-16 md:py-24 border-t border-[#D6C5B1]/70">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-6">
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-[#26241F]">
              We believe the most meaningful spaces are shaped not only by how they look, but by how
              they make us feel.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 space-y-5 text-base leading-relaxed text-[#26241F]/80">
            <p>
              FORMA — Architecture &amp; Interiors is an independent design concept exploring the
              quiet intersection of architecture, interior materiality, and natural light.
            </p>
            <p>
              Our work is guided by restraint, proportion, and a deep respect for place. Rather than
              chasing fleeting visual trends, we focus on creating calm, enduring environments that
              support daily rituals.
            </p>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 pt-2 text-xs tracking-[0.16em] uppercase text-[#26241F] border-b border-[#26241F]/40 pb-1.5"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Studio Principles */}
      <section className="py-20 md:py-28 border-t border-[#D6C5B1]/70">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <p className="label-editorial text-[#796854] mb-4">Design Ethos</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#26241F] mb-14">
            Principles that guide our practice.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {PRINCIPLES.map((item, idx) => (
              <div key={item.title} className="border-t border-[#AA9784]/60 pt-6">
                <span className="label-editorial text-[#796854]">0{idx + 1}</span>
                <h3 className="mt-3 font-serif text-2xl text-[#26241F]">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#26241F]/80">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <ContactCtaSection />
    </div>
  );
}
