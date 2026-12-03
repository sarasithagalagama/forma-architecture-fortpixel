'use client';

import { useState } from 'react';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
  projectType: z.enum([
    'Residential Architecture',
    'Interior Design',
    'Commercial Design',
    'Hospitality Design',
    'Concept Development',
    'Other',
  ]),
  location: z.string().min(2, 'Please enter the project location.'),
  budget: z.string().min(1, 'Please select an estimated budget range.'),
  timeline: z.string().min(1, 'Please select an expected timeline.'),
  description: z.string().min(15, 'Please share a brief description of your project (at least 15 characters).'),
  consent: z.literal(true, {
    message: 'Please acknowledge the concept demonstration notice.',
  }),
});

type FormValues = z.infer<typeof enquirySchema>;

export function ContactForm() {
  const [values, setValues] = useState<Partial<FormValues>>({
    projectType: 'Residential Architecture',
    budget: '',
    timeline: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'demo-submitted'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === 'string' && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('demo-submitted');
    }, 500);
  };

  if (status === 'demo-submitted') {
    return (
      <div className="border border-[#D6C5B1] bg-[#EFE9DF] p-8 md:p-10">
        <p className="label-editorial text-[#796854] mb-3">Demonstration Complete</p>
        <h2 className="font-serif text-3xl text-[#26241F]">Form validated successfully.</h2>
        <p className="mt-4 text-sm leading-relaxed text-[#26241F]/80">
          FORMA — Architecture &amp; Interiors is a self-initiated concept project by FortPixel.
          No enquiry was transmitted or stored, as no live studio backend is connected.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setValues({ projectType: 'Residential Architecture', budget: '', timeline: '' });
          }}
          className="mt-6 text-xs tracking-[0.16em] uppercase text-[#26241F] border-b border-[#26241F]/40 pb-1"
        >
          Reset Form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="border-l-2 border-[#AA9784] pl-4 py-1 text-xs leading-relaxed text-[#796854]">
        Concept Demonstration: This enquiry form validates your input locally. Because FORMA is a
        fictional studio concept, submissions are not sent to a live inbox.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fullName" className="label-editorial text-[#796854] block mb-2">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={values.fullName ?? ''}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            className="w-full border-b border-[#AA9784] bg-transparent py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
            placeholder="Your name"
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-[#796854]">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="label-editorial text-[#796854] block mb-2">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={values.email ?? ''}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            className="w-full border-b border-[#AA9784] bg-transparent py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1.5 text-xs text-[#796854]">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="label-editorial text-[#796854] block mb-2">
            Phone Number (Optional)
          </label>
          <input
            id="phone"
            type="tel"
            value={values.phone ?? ''}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            className="w-full border-b border-[#AA9784] bg-transparent py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
            placeholder="+1 (000) 000-0000"
          />
        </div>

        <div>
          <label htmlFor="projectType" className="label-editorial text-[#796854] block mb-2">
            Project Type *
          </label>
          <select
            id="projectType"
            value={values.projectType}
            onChange={(e) =>
              setValues({ ...values, projectType: e.target.value as FormValues['projectType'] })
            }
            className="w-full border-b border-[#AA9784] bg-[#F3EFE9] py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
          >
            <option value="Residential Architecture">Residential Architecture</option>
            <option value="Interior Design">Interior Design</option>
            <option value="Commercial Design">Commercial Design</option>
            <option value="Hospitality Design">Hospitality Design</option>
            <option value="Concept Development">Concept Development</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label htmlFor="location" className="label-editorial text-[#796854] block mb-2">
            Project Location *
          </label>
          <input
            id="location"
            type="text"
            value={values.location ?? ''}
            onChange={(e) => setValues({ ...values, location: e.target.value })}
            className="w-full border-b border-[#AA9784] bg-transparent py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
            placeholder="City or region"
          />
          {errors.location && <p className="mt-1.5 text-xs text-[#796854]">{errors.location}</p>}
        </div>

        <div>
          <label htmlFor="budget" className="label-editorial text-[#796854] block mb-2">
            Estimated Budget *
          </label>
          <select
            id="budget"
            value={values.budget ?? ''}
            onChange={(e) => setValues({ ...values, budget: e.target.value })}
            className="w-full border-b border-[#AA9784] bg-[#F3EFE9] py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
          >
            <option value="">Select range</option>
            <option value="under-250k">Under \$250k</option>
            <option value="250k-750k">\$250k – \$750k</option>
            <option value="750k-1.5m">\$750k – \$1.5M</option>
            <option value="1.5m-plus">\$1.5M+</option>
          </select>
          {errors.budget && <p className="mt-1.5 text-xs text-[#796854]">{errors.budget}</p>}
        </div>

        <div>
          <label htmlFor="timeline" className="label-editorial text-[#796854] block mb-2">
            Expected Timeline *
          </label>
          <select
            id="timeline"
            value={values.timeline ?? ''}
            onChange={(e) => setValues({ ...values, timeline: e.target.value })}
            className="w-full border-b border-[#AA9784] bg-[#F3EFE9] py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none"
          >
            <option value="">Select timeline</option>
            <option value="immediate">Immediate (1–3 months)</option>
            <option value="6-months">3–6 months</option>
            <option value="12-months">6–12 months</option>
            <option value="exploratory">Exploratory</option>
          </select>
          {errors.timeline && <p className="mt-1.5 text-xs text-[#796854]">{errors.timeline}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="label-editorial text-[#796854] block mb-2">
          Project Description *
        </label>
        <textarea
          id="description"
          rows={4}
          value={values.description ?? ''}
          onChange={(e) => setValues({ ...values, description: e.target.value })}
          className="w-full border-b border-[#AA9784] bg-transparent py-2.5 text-sm text-[#26241F] focus:border-[#26241F] focus:outline-none resize-none"
          placeholder="Tell us about the site, spatial ambitions, and atmosphere you are hoping to create..."
        />
        {errors.description && <p className="mt-1.5 text-xs text-[#796854]">{errors.description}</p>}
      </div>

      <div className="flex items-start gap-3 pt-2">
        <input
          id="consent"
          type="checkbox"
          checked={Boolean(values.consent)}
          onChange={(e) => setValues({ ...values, consent: e.target.checked as true })}
          className="mt-1 h-4 w-4 accent-[#484936]"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-[#26241F]/80">
          I understand that FORMA is a conceptual architecture studio showcase and this form is a
          non-transmitting demonstration.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-[#796854]">{errors.consent}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group inline-flex items-center gap-3 rounded-full bg-[#484936] px-7 py-3.5 text-xs tracking-[0.16em] uppercase text-[#F3EFE9] transition-all duration-300 hover:bg-[#26241F] disabled:opacity-60"
      >
        <span>{status === 'submitting' ? 'Validating...' : 'Validate Enquiry'}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
