'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { Reveal } from '@/components/motion/Reveal';

export function JournalPreviewSection() {
  const articles = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <section className="bg-[#F3EFE9] py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="label-editorial text-[#796854] mb-4">04 / Journal</p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-tight text-[#26241F]">
              Notes on space, light and living.
            </h2>
          </div>
          <Link
            href="/journal"
            className="group inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#26241F] border-b border-[#26241F]/40 pb-1.5 self-start md:self-auto transition-colors hover:border-[#26241F]"
          >
            <span>View Journal</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {articles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.08}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D6C5B1]/30">
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 label-editorial text-[#796854]">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-2xl md:text-[1.75rem] leading-snug text-[#26241F] group-hover:text-[#796854] transition-colors">
                  {article.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
