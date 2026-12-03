'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { Reveal } from '@/components/motion/Reveal';

export function SelectedWorkSection() {
  return (
    <section className="bg-[#F3EFE9] py-24 md:py-32 border-t border-[#D6C5B1]/60">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <p className="label-editorial text-[#796854] mb-4">01 / Selected Work</p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-tight text-[#26241F]">
              An exploration of space.
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#26241F] border-b border-[#26241F]/40 pb-1.5 self-start md:self-auto transition-colors hover:border-[#26241F]"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-10 md:gap-y-24">
          {PROJECTS.map((project, idx) => {
            const isWide = idx === 2 || idx === 5;
            const colSpan = isWide ? 'md:col-span-7' : idx % 2 === 0 ? 'md:col-span-5' : 'md:col-span-5 md:col-start-8';
            const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[3/4]';

            return (
              <Reveal key={project.slug} delay={0.05 * (idx % 3)} className={colSpan}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className={`relative w-full overflow-hidden bg-[#D6C5B1]/30 ${aspectClass}`}>
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes={isWide ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 42vw'}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#D6C5B1]/60 pb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="text-[11px] tracking-[0.16em] text-[#796854]">
                          {project.number}
                        </span>
                        <span className="label-editorial text-[#796854]">
                          {project.categoryLabel}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl text-[#26241F] transition-colors group-hover:text-[#796854]">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#796854] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#26241F]" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
