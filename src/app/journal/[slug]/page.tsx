import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { JOURNAL_ARTICLES, getJournalBySlug } from '@/data/journal';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | FORMA Journal`,
      description: article.excerpt,
      images: [{ url: article.coverImage }],
    },
  };
}

export default async function JournalArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getJournalBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-[#F3EFE9] text-[#26241F] pt-32 md:pt-40 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#796854] hover:text-[#26241F] transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Journal</span>
        </Link>

        <div className="max-w-4xl">
          <div className="flex items-center gap-3 label-editorial text-[#796854] mb-4">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>
          <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] tracking-tight text-[#26241F]">
            {article.title}
          </h1>
        </div>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-[#D6C5B1]/30">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="mx-auto max-w-2xl py-16 md:py-24 space-y-8">
          <blockquote className="border-l-2 border-[#796854] pl-6 font-serif text-2xl md:text-3xl leading-snug text-[#26241F] my-10">
            &ldquo;{article.pullQuote}&rdquo;
          </blockquote>

          {article.content.map((paragraph, idx) => (
            <p key={idx} className="text-base md:text-lg leading-[1.8] text-[#26241F]/85">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Related Articles */}
        <div className="border-t border-[#D6C5B1] pt-16">
          <p className="label-editorial text-[#796854] mb-8">Continue Reading</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {related.map((rel) => (
              <Link key={rel.slug} href={`/journal/${rel.slug}`} className="group block">
                <div className="flex items-center gap-3 label-editorial text-[#796854]">
                  <span>{rel.category}</span>
                  <span>·</span>
                  <span>{rel.readingTime}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl md:text-3xl text-[#26241F] group-hover:text-[#796854] transition-colors">
                  {rel.title}
                </h2>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
