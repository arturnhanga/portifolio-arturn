import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG } from './portfolio';
import { GitHubIcon, LinkedInIcon } from './TechIcons';
import { useReveal } from './useReveal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { ref, isVisible } = useReveal(0.1);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Introduza o seu nome (mínimo 2 caracteres).';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      next.email = 'Introduza um endereço de email válido.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Indique o assunto da mensagem (mínimo 3 caracteres).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (errors[field]) {
      const rechecked = validate(updated);
      setErrors((prev) => ({ ...prev, [field]: rechecked[field] }));
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const bodyText = `Nome: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nMensagem:\n${values.message.trim()}`;
    const mailtoUrl = `mailto:${encodeURIComponent(
      CONTACT_CONFIG.email
    )}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(
      bodyText
    )}`;
    setPreparedMailto(mailtoUrl);
  };

  const handleCopyMessageSummary = async () => {
    const summary = `Para: ${CONTACT_CONFIG.email}\nAssunto: ${values.subject.trim()}\nDe: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="contacto"
      className="py-20 sm:py-24 lg:py-28 border-b border-slate-200/70 dark:border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading + Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#008F61] dark:text-[#00EFA5]">
                Contacto
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                Vamos construir algo incrível juntos?
              </h2>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Tens um projeto interessante, uma oportunidade profissional ou uma ideia que gostarias de transformar em realidade? Vamos conversar.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Email Card */}
              <div className="rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#00A873]/10 dark:bg-[#00EFA5]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#008F61] dark:text-[#00EFA5]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email direto
                    </p>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-colors truncate block"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar endereço de email"
                  className="px-3 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-white/10 hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/50 text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#008F61] dark:text-[#00EFA5]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/40 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center shrink-0 text-slate-800 dark:text-white">
                    <GitHubIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#008F61] dark:group-hover:text-[#00EFA5] transition-colors truncate">
                      {CONTACT_CONFIG.githubHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#008F61] dark:group-hover:text-[#00EFA5] shrink-0 transition-colors" />
              </a>

              {/* LinkedIn Card */}
              <a
                href={CONTACT_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/40 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center shrink-0 text-[#0A66C2]">
                    <LinkedInIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#008F61] dark:group-hover:text-[#00EFA5] transition-colors truncate">
                      {CONTACT_CONFIG.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#008F61] dark:group-hover:text-[#00EFA5] shrink-0 transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nome */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="O seu nome"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-white/[0.03] border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-slate-200 dark:border-white/10 focus:border-[#00A873] dark:focus:border-[#00EFA5] focus:ring-[#00A873]/25 dark:focus:ring-[#00EFA5]/25'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="exemplo@email.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-white/[0.03] border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-slate-200 dark:border-white/10 focus:border-[#00A873] dark:focus:border-[#00EFA5] focus:ring-[#00A873]/25 dark:focus:ring-[#00EFA5]/25'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Assunto */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Assunto
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Sobre o que gostaria de falar?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-white/[0.03] border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors ${
                    errors.subject
                      ? 'border-red-500 focus:ring-red-500/30'
                      : 'border-slate-200 dark:border-white/10 focus:border-[#00A873] dark:focus:border-[#00EFA5] focus:ring-[#00A873]/25 dark:focus:ring-[#00EFA5]/25'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Mensagem */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Descreva o seu projeto, ideia ou oportunidade..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-white/[0.03] border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors resize-y ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-500/30'
                      : 'border-slate-200 dark:border-white/10 focus:border-[#00A873] dark:focus:border-[#00EFA5] focus:ring-[#00A873]/25 dark:focus:ring-[#00EFA5]/25'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#19F5B2] dark:text-[#041E15] transition-all duration-150 shadow-sm hover:shadow-[0_0_24px_-4px_rgba(0,239,165,0.45)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5]"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Preparar mensagem</span>
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Validação imediata dos campos
                </span>
              </div>

              {preparedMailto && (
                <div
                  role="status"
                  className="rounded-xl p-4 bg-[#00A873]/10 dark:bg-[#00EFA5]/10 border border-[#00A873]/30 dark:border-[#00EFA5]/30 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200">
                    <Info className="w-4 h-4 mt-0.5 text-[#008F61] dark:text-[#00EFA5] shrink-0" />
                    <p className="leading-relaxed">
                      Mensagem pronta! Copie o texto ou envie diretamente por email.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pl-6">
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#19F5B2] dark:text-[#041E15] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Enviar por email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessageSummary}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:border-[#00A873] dark:hover:border-[#00EFA5]/50 transition-colors cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#008F61] dark:text-[#00EFA5]" />
                          <span>Mensagem copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar mensagem</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
