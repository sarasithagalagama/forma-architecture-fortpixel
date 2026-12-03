import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { JOURNAL_ARTICLES } from '@/data/journal';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Essays and notes on space, natural light, materiality, and timeless architecture by FORMA.',
};

export default function JournalPage() {
  return (
    <div className="bg-[#F3EFE9] text-[#26241F] pt-36 pb-24 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-16 md:mb-24 max-w-3xl">
          <p className="label-editorial text-[#796854] mb-4">Journal</p>
          <h1 className="font-serif text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-tight text-[#26241F]">
            Notes on space, light and living.
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-24">
          {JOURNAL_ARTICLES.map((article) => (
            <Link key={article.slug} href={`/journal/${article.slug}`} className="group block">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D6C5B1]/30">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 label-editorial text-[#796854]">
                <span>{article.category}</span>
                <span>·</span>
                <span>{article.readingTime}</span>
              </div>
              <h2 className="mt-2.5 font-serif text-3xl text-[#26241F] group-hover:text-[#796854] transition-colors">
                {article.title}
              </h2>
              <p className="mt-3 text-base text-[#26241F]/75 leading-relaxed max-w-xl">
                {article.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
