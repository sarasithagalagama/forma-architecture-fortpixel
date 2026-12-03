import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a conversation with FORMA — Architecture & Interiors. Concept project enquiry demonstration.',
};

export default function ContactPage() {
  return (
    <div className="bg-[#F3EFE9] text-[#26241F] pt-36 pb-24 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <p className="label-editorial text-[#796854] mb-4">Enquiries</p>
            <h1 className="font-serif text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.02] tracking-tight text-[#26241F]">
              Every space begins with a conversation.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#26241F]/80">
              Share the context, ambitions, and timeline of your project. We welcome enquiries for
              residential architecture, interior direction, and boutique hospitality concepts.
            </p>

            <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#D6C5B1]/30">
              <Image
                src="/images/contact/contact-atelier.webp"
                alt="Architectural consultation table with stone and timber samples"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
