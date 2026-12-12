import { ArrowRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BRAND_PROFILE, OFFICIAL_LINKS } from '../data/brandData';
import { HardCta } from './HardCta';

interface QuoteSectionProps {
  defaultFlooringType?: 'Flake Quartz' | 'Solid Epoxy';
}

interface QuoteResponse {
  ok: boolean;
  referenceId?: string;
  nextCsrfToken?: string;
  whatsappUrl?: string;
  whatsappSummary?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export function QuoteSection({ defaultFlooringType = 'Flake Quartz' }: QuoteSectionProps) {
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [flooringType, setFlooringType] = useState<'Flake Quartz' | 'Solid Epoxy'>(
    defaultFlooringType
  );
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<QuoteResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    setFlooringType(defaultFlooringType);
  }, [defaultFlooringType]);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf')
      .then((res) => res.json())
      .then((data: { csrfToken?: string }) => {
        if (active && data.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Refetched on submit if needed
      });
    return () => {
      active = false;
    };
  }, []);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (projectLocation.trim().length < 2) {
      errors.projectLocation = 'Tell us where your project is located.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      let token = csrfToken;
      if (!token) {
        const csrfRes = await fetch('/api/csrf');
        const csrfJson = (await csrfRes.json()) as { csrfToken?: string };
        token = csrfJson.csrfToken || '';
        setCsrfToken(token);
      }

      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token,
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          projectLocation: projectLocation.trim(),
          flooringType,
          notes: notes.trim(),
          website: honeypot,
          elapsedMs: Date.now() - startedAtRef.current,
        }),
      });

      const data = (await res.json()) as QuoteResponse;
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error || 'Unable to submit right now. Please message us on WhatsApp.');
        return;
      }

      if (data.nextCsrfToken) {
        setCsrfToken(data.nextCsrfToken);
      }
      setSubmittedResult(data);
    } catch {
      setFormError('Network error. Please message Avalos directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedResult?.whatsappSummary) return;
    try {
      await navigator.clipboard.writeText(submittedResult.whatsappSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard optional
    }
  };

  const inputClass =
    'w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-base text-[#0D1520] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all';

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="bg-[#FAF8F2] text-[#0D1520] py-20 md:py-28 border-t border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Direct WhatsApp Lead Conversion */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB]">
              Fast Free Estimate
            </p>
            <h2
              id="quote-heading"
              className="font-display font-black text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.96] tracking-tight uppercase"
            >
              Tell Us Where Your Project Is.
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-lg">
              Share your name, phone, and city below—or jump straight into WhatsApp to
              get a fast floor quote from {BRAND_PROFILE.name}.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <HardCta
                href={OFFICIAL_LINKS.whatsapp}
                external
                tone="cobalt"
                size="lg"
              >
                Message Avalos on WhatsApp
              </HardCta>
              <HardCta
                href={OFFICIAL_LINKS.phoneHref}
                tone="dark"
                size="lg"
              >
                Call {OFFICIAL_LINKS.phoneDisplay}
              </HardCta>
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-[#0D1520]">
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2563EB] transition-colors"
              >
                Instagram ({BRAND_PROFILE.instagramHandle})
              </a>
              <a
                href={OFFICIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2563EB] transition-colors"
              >
                TikTok ({BRAND_PROFILE.tiktokHandle})
              </a>
              <a
                href={OFFICIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2563EB] transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Right Column: Simple 4-Field Quote Form */}
          <div className="lg:col-span-7">
            {submittedResult?.ok ? (
              <div className="py-6 border-t border-b border-[#2563EB]/30 flex flex-col gap-6">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#2563EB]">
                  Quote Brief Ready &middot; Ref {submittedResult.referenceId}
                </span>
                <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight">
                  Send This Summary Directly on WhatsApp.
                </h3>
                <pre className="bg-white border border-slate-200 rounded-2xl p-5 text-sm text-[#0D1520] whitespace-pre-wrap font-sans leading-relaxed">
                  {submittedResult.whatsappSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-4">
                  <HardCta
                    href={submittedResult.whatsappUrl || OFFICIAL_LINKS.whatsapp}
                    external
                    tone="cobalt"
                    size="lg"
                  >
                    Open WhatsApp Now
                  </HardCta>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="cta-hard-box bg-[#0D1520] hover:bg-[#1E293B] text-white px-6 py-4 text-xs sm:text-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#E5C17B]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedResult(null);
                      startedAtRef.current = Date.now();
                    }}
                    className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#0D1520] bg-transparent border-none px-3 py-3 cursor-pointer"
                  >
                    Edit Info
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                {/* Honeypot */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="quote-website">Website</label>
                  <input
                    id="quote-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-semibold text-[#B97953]">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0D1520] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className={inputClass}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs font-semibold text-[#B97953]">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0D1520] mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(305) 555-0199"
                      className={inputClass}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs font-semibold text-[#B97953]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0D1520] mb-2"
                  >
                    Where Is Your Project Located? *
                  </label>
                  <input
                    id="quote-location"
                    type="text"
                    required
                    value={projectLocation}
                    onChange={(e) => setProjectLocation(e.target.value)}
                    placeholder="City or neighborhood (e.g. Miami, Doral, Coral Gables)"
                    className={inputClass}
                  />
                  {fieldErrors.projectLocation && (
                    <p className="mt-1.5 text-xs font-semibold text-[#B97953]">
                      {fieldErrors.projectLocation}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0D1520] mb-2.5">
                    Flooring Type
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Flake Quartz', 'Solid Epoxy'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFlooringType(option)}
                        className={`rounded-xl py-3.5 px-4 text-sm font-extrabold uppercase tracking-wide border transition-all cursor-pointer ${
                          flooringType === option
                            ? 'bg-[#0D1520] text-white border-[#0D1520] shadow-md'
                            : 'bg-white text-slate-600 border-slate-300 hover:border-[#2563EB] hover:text-[#0D1520]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0D1520] mb-2"
                  >
                    Brief Project Note (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="2-car garage, patio, or commercial floor details..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cta-hard-box bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.5)] px-8 py-4 text-sm sm:text-[15px] disabled:opacity-50"
                  >
                    <span>
                      {submitting ? 'Preparing Quote...' : 'Get Your Free Floor Quote'}
                    </span>
                    <ArrowRight className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
                  </button>

                  <HardCta href={OFFICIAL_LINKS.whatsapp} external tone="dark" size="lg">
                    Chat on WhatsApp
                  </HardCta>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
