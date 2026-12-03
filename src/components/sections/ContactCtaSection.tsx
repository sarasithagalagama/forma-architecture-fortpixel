'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

export function ContactCtaSection() {
  return (
    <section className="bg-[#EFE9DF] py-24 md:py-36 border-t border-[#D6C5B1]/70">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <Reveal className="md:col-span-7">
            <p className="label-editorial text-[#796854] mb-4">05 / Enquiries</p>
            <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] tracking-tight text-[#26241F]">
              Let&apos;s imagine something meaningful.
            </h2>
            <p className="mt-6 text-base md:text-lg text-[#26241F]/80 max-w-md">
              Every considered space begins with a conversation.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#484936] px-7 py-3.5 text-xs tracking-[0.16em] uppercase text-[#F3EFE9] transition-all duration-300 hover:bg-[#26241F]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#D6C5B1]/30">
              <Image
                src="/images/hero/contact-stone.webp"
                alt="Soft natural light falling across a carved travertine architectural detail"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
