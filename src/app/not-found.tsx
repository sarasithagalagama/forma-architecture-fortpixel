import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#F3EFE9] px-6 text-center text-[#26241F]">
      <p className="label-editorial text-[#796854] mb-4">404 / Space Not Found</p>
      <h1 className="font-serif text-5xl md:text-7xl tracking-tight">
        This room does not exist.
      </h1>
      <p className="mt-5 max-w-md text-base text-[#26241F]/75">
        The page you are looking for may have been moved or does not exist in this index.
      </p>
      <Link
        href="/"
        className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#484936] px-7 py-3.5 text-xs tracking-[0.16em] uppercase text-[#F3EFE9] transition-colors hover:bg-[#26241F]"
      >
        <span>Return Home</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
