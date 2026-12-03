import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy and concept project disclosure for FORMA — Architecture & Interiors.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F3EFE9] text-[#26241F] pt-36 pb-24 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-3xl px-6 md:px-12 space-y-8">
        <div>
          <p className="label-editorial text-[#796854] mb-4">Legal &amp; Disclosure</p>
          <h1 className="font-serif text-4xl md:text-6xl text-[#26241F]">Privacy Policy</h1>
        </div>

        <div className="space-y-6 text-base leading-relaxed text-[#26241F]/85 pt-6 border-t border-[#D6C5B1]">
          <p>
            <strong>Concept Project Disclosure:</strong> FORMA — Architecture &amp; Interiors is a
            self-initiated architectural and digital design concept created by{' '}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              FortPixel
            </a>
            . All architectural projects, case studies, and imagery presented on this website are
            conceptual explorations.
          </p>
          <p>
            <strong>Enquiry Form:</strong> The project enquiry form on the Contact page performs
            client-side validation for demonstration purposes only. No personal data is transmitted,
            stored, or processed on an external server.
          </p>
          <p>
            <strong>Session Storage:</strong> A single browser session flag
            (`forma_loader_seen`) is used to ensure the opening title sequence plays only once per
            visit. No tracking cookies or third-party analytics are active.
          </p>
        </div>
      </div>
    </div>
  );
}
