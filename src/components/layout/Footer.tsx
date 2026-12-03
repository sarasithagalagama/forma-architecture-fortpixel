'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#D6C5B1] bg-[#F3EFE9] text-[#26241F]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 pt-16 pb-10">
        {/* Top Row: Brand Statement & Navigation */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-[#D6C5B1]/70">
          <div className="md:col-span-5">
            <p className="label-editorial text-[#796854] mb-4">FORMA — Architecture & Interiors</p>
            <p className="font-serif text-2xl md:text-3xl leading-snug text-[#26241F] max-w-md">
              Designing spaces that feel as meaningful as they are beautiful.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-3.5">
              <span className="label-editorial text-[#796854] mb-1">Explore</span>
              <Link href="/studio" className="text-[15px] text-[#26241F]/85 hover:text-[#26241F] transition-colors">
                Studio
              </Link>
              <Link href="/projects" className="text-[15px] text-[#26241F]/85 hover:text-[#26241F] transition-colors">
                Projects
              </Link>
              <Link href="/services" className="text-[15px] text-[#26241F]/85 hover:text-[#26241F] transition-colors">
                Services
              </Link>
              <Link href="/journal" className="text-[15px] text-[#26241F]/85 hover:text-[#26241F] transition-colors">
                Journal
              </Link>
            </div>

            <div className="flex flex-col gap-3.5">
              <span className="label-editorial text-[#796854] mb-1">Connect</span>
              <Link href="/contact" className="text-[15px] text-[#26241F]/85 hover:text-[#26241F] transition-colors">
                Start a Conversation
              </Link>
              <Link href="/privacy" className="text-[15px] text-[#26241F]/85 hover:text-[#26241F] transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>

          <div className="md:col-span-2 flex md:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#796854] hover:text-[#26241F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26241F]"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="py-10 md:py-14 overflow-hidden select-none">
          <div className="font-serif text-[18vw] md:text-[15vw] leading-[0.82] tracking-[0.06em] text-[#26241F] text-center">
            FORMA
          </div>
        </div>

        {/* Bottom Discreet Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#796854] pt-4 border-t border-[#D6C5B1]/50">
          <p>An independent architecture and interiors website concept.</p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#26241F] underline underline-offset-4 decoration-[#AA9784] hover:decoration-[#26241F] transition-colors"
            >
              FortPixel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
