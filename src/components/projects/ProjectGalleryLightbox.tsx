'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectImage } from '@/types';

interface ProjectGalleryLightboxProps {
  images: ProjectImage[];
}

export function ProjectGalleryLightbox({ images }: ProjectGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="space-y-16 md:space-y-24">
        {images.map((img, idx) => {
          const isLandscape = img.aspect === 'landscape';
          return (
            <figure
              key={`${img.src}-${idx}`}
              className={isLandscape ? 'w-full' : 'mx-auto max-w-3xl'}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative block w-full overflow-hidden bg-[#D6C5B1]/30 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26241F] ${
                  isLandscape ? 'aspect-[16/10]' : img.aspect === 'square' ? 'aspect-square' : 'aspect-[3/4]'
                }`}
                aria-label={`Open image ${idx + 1} in lightbox: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={isLandscape ? '100vw' : '(max-width: 768px) 100vw, 768px'}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </button>
              {img.caption && (
                <figcaption className="mt-4 text-xs tracking-[0.06em] text-[#796854]">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#26241F]/95 p-4 md:p-10 text-[#F3EFE9]"
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-6 right-6 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#F3EFE9]/80 hover:text-[#F3EFE9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EFE9]"
            aria-label="Close lightbox"
          >
            <span>Close</span>
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                className="absolute left-4 md:left-8 p-2 text-[#F3EFE9]/75 hover:text-[#F3EFE9] focus-visible:outline-2 focus-visible:outline-[#F3EFE9]"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                className="absolute right-4 md:right-8 p-2 text-[#F3EFE9]/75 hover:text-[#F3EFE9] focus-visible:outline-2 focus-visible:outline-[#F3EFE9]"
                aria-label="Next image"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          )}

          <div className="relative h-[78vh] w-full max-w-5xl">
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {images[activeIndex].caption && (
            <p className="absolute bottom-6 left-6 right-6 text-center text-xs tracking-[0.08em] text-[#D6C5B1]">
              {images[activeIndex].caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
