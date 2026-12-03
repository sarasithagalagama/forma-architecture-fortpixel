import type { Metadata } from 'next';
import { ProjectsFilterGrid } from '@/components/projects/ProjectsFilterGrid';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected architectural and interior design concept studies by FORMA — exploring residential, commercial, and hospitality spaces.',
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F3EFE9] pt-36 pb-24 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-16 md:mb-20">
          <div className="md:col-span-7">
            <p className="label-editorial text-[#796854] mb-4">Index / 01 — 06</p>
            <h1 className="font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-[#26241F]">
              Selected
              <br />
              Spaces.
            </h1>
          </div>
          <div className="md:col-span-5">
            <p className="text-base md:text-lg leading-relaxed text-[#26241F]/80">
              A curated collection of conceptual architectural and interior design studies,
              investigating materiality, natural light, and human-scale environments.
            </p>
          </div>
        </div>

        <ProjectsFilterGrid />
      </div>
    </div>
  );
}
