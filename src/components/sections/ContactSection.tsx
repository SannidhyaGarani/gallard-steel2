import { useState, type FormEvent } from 'react';
import { AlertCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SceneWrapper, DefaultWebGLFallback } from '../three/SceneWrapper';
import { FinaleComponent } from '../three/FinaleComponent';
import { Button } from '../ui/Button';

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'submitted'; message: string }
  | { status: 'integration-required'; mailtoHref: string }
  | { status: 'error'; message: string };

const initialValues: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  industry: siteContent.contact.industryOptions[0],
  details: '',
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const reducedMotion = usePrefersReducedMotion();

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!data.companyName.trim() || data.companyName.trim().length < 2) {
      nextErrors.companyName = 'Please enter your company or organisation name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please provide a valid business email address.';
    }
    if (!/^[+\d\s\-()]{7,20}$/.test(data.phone.trim())) {
      nextErrors.phone = 'Please provide a valid contact telephone number.';
    }
    if (!data.industry.trim()) {
      nextErrors.industry = 'Please select an industry sector.';
    }
    if (!data.details.trim() || data.details.trim().length < 15) {
      nextErrors.details = 'Please describe your enquiry requirements (minimum 15 characters).';
    }
    return nextErrors;
  };

  const buildMailtoHref = (data: FormValues): string => {
    const subject = encodeURIComponent(
      `Engineering Enquiry — ${data.companyName.trim()} (${data.industry})`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${data.fullName.trim()}`,
        `Company Name: ${data.companyName.trim()}`,
        `Email: ${data.email.trim()}`,
        `Phone: ${data.phone.trim()}`,
        `Industry: ${data.industry}`,
        '',
        'Enquiry Details:',
        data.details.trim(),
      ].join('\n')
    );
    return `mailto:${siteContent.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const endpoint = siteContent.contact.formEndpoint.trim();

    if (!endpoint) {
      // Do NOT fake a backend success message when no submission endpoint is configured.
      setSubmission({
        status: 'integration-required',
        mailtoHref: buildMailtoHref(values),
      });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmission({
        status: 'submitted',
        message: 'Your enquiry has been transmitted to Gallard Steel Limited.',
      });
      setValues(initialValues);
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Unable to reach the configured submission endpoint. Please contact us directly via email or phone.',
      });
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submission.status !== 'idle') {
      setSubmission({ status: 'idle' });
    }
  };

  return (
    <section
      id="contact"
      aria-label="Connect with Gallard Steel Limited"
      className="relative overflow-hidden border-t border-silver/10 bg-graphite py-24 lg:py-36"
    >
      {/* Subtle 3D Component Receding in Background */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <SceneWrapper
          camera={{ position: [0, 0.3, 4.8], fov: 36 }}
          fallback={<DefaultWebGLFallback label="GALLARD STEEL // CONTACT" />}
        >
          <FinaleComponent reducedMotion={reducedMotion} />
        </SceneWrapper>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-graphite via-graphite/88 to-graphite/60" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Headline & Verified Contact Details */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-precision" />
              <span className="tech-label text-precision">{siteContent.contact.eyebrow}</span>
            </div>

            <h2 className="font-display text-4xl font-bold tracking-editorial text-offwhite sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
              <span className="block">{siteContent.contact.headlineLine1}</span>
              <span className="mt-1.5 block metallic-text">{siteContent.contact.headlineLine2}</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-silver/85 sm:text-lg">
              {siteContent.contact.supportingText}
            </p>

            {/* Direct Channels */}
            <div className="mt-10 space-y-4 border-t border-silver/15 pt-8">
              <a
                href={siteContent.contact.phoneHref}
                className="group flex items-center gap-4 border border-silver/15 bg-titanium/70 p-4 backdrop-blur-md transition-colors hover:border-precision/70"
              >
                <Phone className="h-4 w-4 text-precision" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Telephone
                  </span>
                  <span className="text-base font-medium text-offwhite group-hover:text-precision">
                    {siteContent.contact.phone}
                  </span>
                </div>
              </a>

              <a
                href={siteContent.contact.emailHref}
                className="group flex items-center gap-4 border border-silver/15 bg-titanium/70 p-4 backdrop-blur-md transition-colors hover:border-precision/70"
              >
                <Mail className="h-4 w-4 text-precision" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Electronic Mail
                  </span>
                  <span className="text-base font-medium text-offwhite group-hover:text-precision">
                    {siteContent.contact.email}
                  </span>
                </div>
              </a>
            </div>

            {/* Registered Office & Facility Addresses */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-silver/10 bg-graphite/80 p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-precision">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    {siteContent.company.registeredOffice.label}
                  </span>
                </div>
                <address className="mt-3 not-italic text-xs leading-relaxed text-silver/85">
                  {siteContent.company.registeredOffice.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>

              <div className="border border-silver/10 bg-graphite/80 p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-precision">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    {siteContent.company.manufacturingFacility.label}
                  </span>
                </div>
                <address className="mt-3 not-italic text-xs leading-relaxed text-silver/85">
                  {siteContent.company.manufacturingFacility.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-silver/15 bg-titanium/80 p-6 backdrop-blur-xl sm:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-silver/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-offwhite">
                  {siteContent.contact.ctaLabel}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  ALL FIELDS REQUIRED
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full border border-silver/20 bg-graphite/90 px-4 py-3 text-sm text-offwhite placeholder:text-muted/60 focus:border-precision focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="contact-companyName"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver"
                  >
                    Company Name
                  </label>
                  <input
                    id="contact-companyName"
                    name="companyName"
                    type="text"
                    required
                    value={values.companyName}
                    onChange={(e) => updateField('companyName', e.target.value)}
                    placeholder="Organisation / Enterprise"
                    aria-invalid={Boolean(errors.companyName)}
                    className="w-full border border-silver/20 bg-graphite/90 px-4 py-3 text-sm text-offwhite placeholder:text-muted/60 focus:border-precision focus:outline-none"
                  />
                  {errors.companyName && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.companyName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full border border-silver/20 bg-graphite/90 px-4 py-3 text-sm text-offwhite placeholder:text-muted/60 focus:border-precision focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91-00000 00000"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full border border-silver/20 bg-graphite/90 px-4 py-3 text-sm text-offwhite placeholder:text-muted/60 focus:border-precision focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Industry */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-industry"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver"
                  >
                    Industry
                  </label>
                  <select
                    id="contact-industry"
                    name="industry"
                    value={values.industry}
                    onChange={(e) => updateField('industry', e.target.value)}
                    aria-invalid={Boolean(errors.industry)}
                    className="w-full border border-silver/20 bg-graphite/90 px-4 py-3 text-sm text-offwhite focus:border-precision focus:outline-none"
                  >
                    {siteContent.contact.industryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.industry && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.industry}
                    </p>
                  )}
                </div>

                {/* Enquiry Details */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-details"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver"
                  >
                    Enquiry Details
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    value={values.details}
                    onChange={(e) => updateField('details', e.target.value)}
                    placeholder="Outline component requirements, application sector, or engineering inquiry..."
                    aria-invalid={Boolean(errors.details)}
                    className="w-full resize-y border border-silver/20 bg-graphite/90 px-4 py-3 text-sm text-offwhite placeholder:text-muted/60 focus:border-precision focus:outline-none"
                  />
                  {errors.details && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.details}
                    </p>
                  )}
                </div>
              </div>

              {/* Honest Submission Status / Integration Notice */}
              {submission.status === 'integration-required' && (
                <div
                  role="status"
                  className="mt-6 border border-precision/50 bg-graphite/95 p-5 text-sm text-silver"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-precision" />
                    <div className="space-y-3">
                      <p className="text-offwhite">
                        Validation passed. Automated server submission requires configuring{' '}
                        <code className="font-mono text-xs text-precision">
                          siteContent.contact.formEndpoint
                        </code>{' '}
                        in{' '}
                        <code className="font-mono text-xs text-silver">
                          src/config/siteContent.ts
                        </code>
                        .
                      </p>
                      <p className="text-xs text-muted">
                        To send this enquiry immediately through your email client to{' '}
                        {siteContent.contact.email}, use the direct dispatch button below:
                      </p>
                      <a
                        href={submission.mailtoHref}
                        className="inline-flex items-center gap-2 border border-precision bg-precision/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-precision/25"
                      >
                        <Send className="h-3.5 w-3.5 text-precision" />
                        <span>Open Pre-Filled Email to {siteContent.contact.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {submission.status === 'submitted' && (
                <div
                  role="status"
                  className="mt-6 border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
                >
                  {submission.message}
                </div>
              )}

              {submission.status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 border border-amber-500/40 bg-amber-950/30 p-4 text-sm text-amber-200"
                >
                  {submission.message}
                </div>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Direct Desk // {siteContent.contact.email}
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submission.status === 'submitting'}
                >
                  {submission.status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
