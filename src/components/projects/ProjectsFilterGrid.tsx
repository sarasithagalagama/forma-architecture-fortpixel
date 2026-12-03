'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { ProjectCategory } from '@/types';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Residential',
  'Interiors',
  'Commercial',
  'Hospitality',
];

export function ProjectsFilterGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Accessible Category Filters */}
      <div
        className="flex flex-wrap items-center gap-3 md:gap-5 border-b border-[#D6C5B1] pb-6 mb-14 md:mb-20"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs tracking-[0.14em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26241F] ${
                active
                  ? 'bg-[#26241F] text-[#F3EFE9]'
                  : 'bg-transparent text-[#796854] hover:text-[#26241F] border border-[#D6C5B1]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Asymmetrical Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl text-[#26241F]">No projects found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-10 md:gap-y-24">
          {filtered.map((project, idx) => {
            const isWide = idx % 3 === 2;
            const colSpan = isWide
              ? 'md:col-span-8 md:col-start-3'
              : idx % 2 === 0
              ? 'md:col-span-5'
              : 'md:col-span-6 md:col-start-7';
            const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[3/4]';

            return (
              <div key={project.slug} className={colSpan}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className={`relative w-full overflow-hidden bg-[#D6C5B1]/30 ${aspectClass}`}>
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes={isWide ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 45vw'}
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
                      <h2 className="font-serif text-2xl md:text-3xl text-[#26241F] transition-colors group-hover:text-[#796854]">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#26241F]/75 max-w-md">{project.summary}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#796854] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#26241F]" />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
