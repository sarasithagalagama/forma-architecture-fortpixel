import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import { ProjectGalleryLightbox } from '@/components/projects/ProjectGalleryLightbox';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | FORMA`,
      description: project.summary,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="bg-[#F3EFE9] text-[#26241F]">
      {/* Project Hero */}
      <section className="pt-32 md:pt-40 pb-12 md:pb-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <span className="text-xs tracking-[0.16em] text-[#796854]">{project.number}</span>
              <span className="label-editorial text-[#796854]">{project.categoryLabel}</span>
            </div>
            <span className="rounded-full border border-[#D6C5B1] px-4 py-1 text-[11px] tracking-[0.14em] uppercase text-[#796854]">
              {project.status}
            </span>
          </div>

          <h1 className="font-serif text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.95] tracking-tight text-[#26241F] max-w-4xl">
            {project.title}
          </h1>

          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-[#D6C5B1]/30">
            <Image
              src={project.heroImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Introduction & Metadata */}
      <section className="py-16 md:py-24 border-b border-[#D6C5B1]/70">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-serif text-2xl md:text-4xl leading-snug text-[#26241F]">
              {project.statement}
            </p>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#26241F]/80">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#D6C5B1] pt-8 lg:pt-0 lg:pl-12 space-y-5 text-sm">
            <div>
              <span className="label-editorial text-[#796854] block mb-1">Typology</span>
              <span>{project.typology}</span>
            </div>
            <div>
              <span className="label-editorial text-[#796854] block mb-1">Design Focus</span>
              <span>{project.designFocus}</span>
            </div>
            <div>
              <span className="label-editorial text-[#796854] block mb-1">Spatial Concept</span>
              <span>{project.spatialConcept}</span>
            </div>
            <div>
              <span className="label-editorial text-[#796854] block mb-1">Status</span>
              <span>{project.status}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Design Narrative */}
      <section className="py-16 md:py-24 border-b border-[#D6C5B1]/70">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="label-editorial text-[#796854]">Design Narrative</p>
            <h2 className="mt-3 font-serif text-3xl text-[#26241F]">
              Concept, environment &amp; atmosphere.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-8 text-base leading-relaxed text-[#26241F]/85">
            <div>
              <h3 className="label-editorial text-[#796854] mb-2">Architectural Concept</h3>
              <p>{project.narrative.concept}</p>
            </div>
            <div>
              <h3 className="label-editorial text-[#796854] mb-2">Environmental Response</h3>
              <p>{project.narrative.environment}</p>
            </div>
            <div>
              <h3 className="label-editorial text-[#796854] mb-2">Spatial Planning</h3>
              <p>{project.narrative.planning}</p>
            </div>
            <div>
              <h3 className="label-editorial text-[#796854] mb-2">Materiality &amp; Light</h3>
              <p>
                {project.narrative.materials} {project.narrative.light}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Sequence with Lightbox */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <ProjectGalleryLightbox images={project.gallery} />
        </div>
      </section>

      {/* Material Palette */}
      <section className="bg-[#EFE9DF] py-20 md:py-28 border-y border-[#D6C5B1]/70">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <p className="label-editorial text-[#796854] mb-3">Materiality</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#26241F] mb-12">
            Tactile Material Palette
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {project.materials.map((mat) => (
              <div key={mat.name} className="border-t border-[#AA9784]/60 pt-5">
                <div
                  className="h-10 w-10 rounded-full border border-[#26241F]/15 mb-4"
                  style={{ backgroundColor: mat.swatch }}
                  aria-hidden="true"
                />
                <h3 className="font-serif text-xl text-[#26241F]">{mat.name}</h3>
                <p className="mt-2 text-sm text-[#26241F]/75">{mat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Project Navigation */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-8">
          <Link href={`/projects/${prevProject.slug}`} className="group flex items-center gap-4">
            <ArrowLeft className="h-4 w-4 text-[#796854] transition-transform group-hover:-translate-x-1" />
            <div>
              <span className="label-editorial text-[#796854] block">Previous Project</span>
              <span className="font-serif text-2xl text-[#26241F] group-hover:text-[#796854] transition-colors">
                {prevProject.title}
              </span>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-end gap-4 text-right"
          >
            <div>
              <span className="label-editorial text-[#796854] block">Next Project</span>
              <span className="font-serif text-2xl text-[#26241F] group-hover:text-[#796854] transition-colors">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-[#796854] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </article>
  );
}
