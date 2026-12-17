import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Youtube,
} from 'lucide-react';
import type {
  ContactFormPayload,
  ContactSubmissionResponse,
  ContactValidationErrors,
  ServiceItem,
  SiteSettings,
} from '../types/cms';
import {
  buildContactMailtoUrl,
  validateContactPayload,
} from '../utils/cmsLogic';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  services: ServiceItem[];
  settings: SiteSettings;
  prefilledService: string;
}

const INITIAL_FORM: ContactFormPayload = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  serviceType: '',
  eventDate: '',
  eventLocation: '',
  budget: '',
  description: '',
};

export function ContactSection({
  services,
  settings,
  prefilledService,
}: ContactSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [form, setForm] = useState<ContactFormPayload>({
    ...INITIAL_FORM,
    serviceType: prefilledService || '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactSubmissionResponse | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setForm((prev) => ({ ...prev, serviceType: prefilledService }));
      setErrors((prev) => ({ ...prev, serviceType: undefined }));
    }
  }, [prefilledService]);

  const handleChange = (
    field: keyof ContactFormPayload,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setResult(null);

    const validationErrors = validateContactPayload(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          formspreeEndpoint: settings.formspreeEndpoint || undefined,
        }),
      });

      const data = (await response.json()) as ContactSubmissionResponse;

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data.message ||
            'Impossible de traiter votre demande pour le moment. Veuillez vérifier vos informations.',
        );
        return;
      }

      setResult(data);
      if (data.emailSent) {
        setForm({ ...INITIAL_FORM, serviceType: '' });
      }
    } catch {
      const mailtoFallback = buildContactMailtoUrl(form, settings.contactEmail);
      setResult({
        ok: true,
        emailSent: false,
        deliveryMode: 'mailto_required',
        recipientEmail: settings.contactEmail,
        message:
          'Le serveur d’envoi automatique n’est pas joignable actuellement. Cliquez ci-dessous pour transmettre votre demande pré-remplie directement depuis votre messagerie.',
        mailtoUrl: mailtoFallback,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const serviceOptions = [
    ...services.map((s) => s.title),
    'PACK PHOTO + VIDÉO COMPLET',
    'AUTRE PROJET SPORTIF',
  ];

  const socialItems = [
    { label: 'Instagram', href: settings.socials.instagram, icon: Instagram },
    { label: 'TikTok', href: settings.socials.tiktok, icon: ExternalLink },
    { label: 'YouTube', href: settings.socials.youtube, icon: Youtube },
    { label: 'LinkedIn', href: settings.socials.linkedin, icon: Linkedin },
  ].filter((item) => item.href && item.href.trim().length > 0);

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`reveal-section ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      } relative bg-[#111111] py-24 lg:py-32 border-t border-white/10`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Contact Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#FF5A1F] tabular-nums tracking-[0.18em]">
                06
              </span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-400">
                TRAVAILLONS ENSEMBLE
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-white leading-[0.95]"
            >
              UN ÉVÉNEMENT À COUVRIR ? UNE HISTOIRE À RACONTER ?
            </h2>

            <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed">
              Présentez-nous votre projet et construisons ensemble une expérience
              visuelle à votre image.
            </p>

            {/* Direct Contact Details */}
            <div className="mt-10 pt-8 border-t border-white/10 space-y-5">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#FF5A1F] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                    Contact direct
                  </p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="mt-1 inline-block text-base font-medium text-white hover:text-[#FF5A1F] transition-colors"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#FF5A1F] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                    Zone d&rsquo;intervention
                  </p>
                  <p className="mt-1 text-base text-neutral-200">
                    {settings.locationLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            {socialItems.length > 0 && (
              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 mb-4">
                  Réseaux sociaux
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {socialItems.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#080808] border border-white/12 hover:border-[#FF5A1F] text-xs font-mono uppercase tracking-[0.14em] text-neutral-200 hover:text-white transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                        <span>{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Professional Project Brief Form */}
          <div className="lg:col-span-7 bg-[#080808] border border-white/10 p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* 1. Nom et prénom */}
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Nom et prénom <span className="text-[#FF5A1F]">*</span>
                  </label>
                  <input
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Ex. Camille Laurent"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#FF5A1F]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Adresse e-mail */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Adresse e-mail <span className="text-[#FF5A1F]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="vous@organisation.fr"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#FF5A1F]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* 3. Téléphone facultatif */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Téléphone <span className="text-neutral-500">(facultatif)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="06 00 00 00 00"
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none"
                  />
                </div>

                {/* 4. Club, entreprise ou organisation */}
                <div>
                  <label
                    htmlFor="contact-organization"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Club, entreprise ou organisation <span className="text-[#FF5A1F]">*</span>
                  </label>
                  <input
                    id="contact-organization"
                    name="organization"
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) => handleChange('organization', e.target.value)}
                    placeholder="Nom de votre structure"
                    aria-invalid={Boolean(errors.organization)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none"
                  />
                  {errors.organization && (
                    <p role="alert" className="mt-1.5 text-xs text-[#FF5A1F]">
                      {errors.organization}
                    </p>
                  )}
                </div>

                {/* 5. Type de prestation */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-service"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Type de prestation <span className="text-[#FF5A1F]">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="serviceType"
                    required
                    value={form.serviceType}
                    onChange={(e) => handleChange('serviceType', e.target.value)}
                    aria-invalid={Boolean(errors.serviceType)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white text-sm transition-colors outline-none"
                  >
                    <option value="">Sélectionnez une prestation</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && (
                    <p role="alert" className="mt-1.5 text-xs text-[#FF5A1F]">
                      {errors.serviceType}
                    </p>
                  )}
                </div>

                {/* 6. Date de l'événement */}
                <div>
                  <label
                    htmlFor="contact-date"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Date de l&rsquo;événement
                  </label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => handleChange('eventDate', e.target.value)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white text-sm transition-colors outline-none"
                  />
                </div>

                {/* 7. Lieu de l'événement */}
                <div>
                  <label
                    htmlFor="contact-location"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Lieu de l&rsquo;événement
                  </label>
                  <input
                    id="contact-location"
                    name="eventLocation"
                    type="text"
                    value={form.eventLocation}
                    onChange={(e) => handleChange('eventLocation', e.target.value)}
                    placeholder="Ville, stade ou gymnase"
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none"
                  />
                </div>

                {/* 8. Budget indicatif facultatif */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-budget"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Budget indicatif <span className="text-neutral-500">(facultatif)</span>
                  </label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    value={form.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    placeholder="Ex. 500€ – 1 500€, à définir selon livrables..."
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none"
                  />
                </div>

                {/* 9. Description du projet */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-description"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300 mb-2"
                  >
                    Description du projet <span className="text-[#FF5A1F]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={5}
                    required
                    value={form.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Discipline, durée de couverture souhaitée, livrables attendus (photos, aftermovie, formats verticaux...), objectifs de diffusion..."
                    aria-invalid={Boolean(errors.description)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/15 focus:border-[#FF5A1F] text-white placeholder:text-neutral-600 text-sm transition-colors outline-none resize-y"
                  />
                  {errors.description && (
                    <p role="alert" className="mt-1.5 text-xs text-[#FF5A1F]">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Honest Server Error */}
              {serverError && (
                <div
                  role="alert"
                  className="p-4 bg-[#1d1210] border border-[#FF5A1F]/50 flex items-start gap-3 text-sm text-neutral-200"
                >
                  <AlertCircle className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{serverError}</p>
                </div>
              )}

              {/* Honest Delivery Feedback (Never displays fake email confirmation) */}
              {result && result.emailSent && (
                <div
                  role="status"
                  data-testid="contact-delivery-confirmed"
                  className="p-5 bg-[#0f1a14] border border-emerald-500/40 flex items-start gap-3 text-sm text-neutral-100"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      Demande transmise avec succès
                    </p>
                    <p className="mt-1 text-neutral-300">{result.message}</p>
                  </div>
                </div>
              )}

              {result && !result.emailSent && (
                <div
                  role="status"
                  data-testid="contact-delivery-mailto"
                  className="p-5 bg-[#191512] border border-[#FF5A1F]/50 space-y-3 text-sm text-neutral-200"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">
                        Demande validée — Finalisez l&rsquo;envoi par e-mail
                      </p>
                      <p className="mt-1 text-neutral-300 leading-relaxed">
                        {result.message}
                      </p>
                    </div>
                  </div>
                  {result.mailtoUrl && (
                    <div className="pl-8">
                      <a
                        href={result.mailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Envoyer vers {result.recipientEmail}</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-neutral-500">
                  Les champs marqués <span className="text-[#FF5A1F]">*</span> sont
                  obligatoires.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FF5A1F] hover:bg-[#e54911] disabled:opacity-60 text-white text-xs font-bold tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'ENVOI EN COURS...' : 'ENVOYER MA DEMANDE'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
