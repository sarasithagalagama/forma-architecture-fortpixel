'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { href: '/studio', label: 'Studio', index: '01' },
  { href: '/projects', label: 'Projects', index: '02' },
  { href: '/services', label: 'Services', index: '03' },
  { href: '/journal', label: 'Journal', index: '04' },
  { href: '/contact', label: 'Contact', index: '05' },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = isHome ? window.innerHeight * 0.72 : 24;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useLightText = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? 'bg-[#F3EFE9]/95 backdrop-blur-sm border-b border-[#D6C5B1]/60 text-[#26241F]'
            : 'bg-transparent text-[#F3EFE9]'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12">
          {/* Left: FORMA Wordmark */}
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.22em] uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            aria-label="FORMA — Home"
          >
            FORMA
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] tracking-[0.12em] uppercase transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                    active ? 'opacity-100 font-medium' : 'opacity-85'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute -bottom-1 left-0 h-[1px] w-full ${
                        useLightText ? 'bg-[#F3EFE9]' : 'bg-[#26241F]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Far Right: Start a Project CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2 text-[12px] tracking-[0.12em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                useLightText
                  ? 'border border-[#F3EFE9]/50 text-[#F3EFE9] hover:bg-[#F3EFE9] hover:text-[#26241F]'
                  : 'bg-[#484936] text-[#F3EFE9] hover:bg-[#26241F]'
              }`}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden inline-flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase py-2 px-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <span>Menu</span>
            <span className="flex flex-col gap-[4px] w-4" aria-hidden="true">
              <span className="block h-[1px] w-full bg-current" />
              <span className="block h-[1px] w-full bg-current" />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#F3EFE9] text-[#26241F] px-6 py-7 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-xl tracking-[0.22em] uppercase"
              >
                FORMA
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase py-2 px-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26241F]"
                aria-label="Close navigation menu"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Primary">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline gap-4 py-1"
                  >
                    <span className="text-[11px] tracking-[0.16em] text-[#796854]">{item.index}</span>
                    <span className="font-serif text-4xl tracking-tight text-[#26241F] transition-colors group-hover:text-[#796854]">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-[#D6C5B1] pt-6 flex items-center justify-between">
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#796854]">
                Architecture & Interiors
              </span>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-[#484936] px-5 py-2.5 text-[12px] tracking-[0.12em] uppercase text-[#F3EFE9]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
