import React from 'react';
import { Mail } from 'lucide-react';
import { CONTACT_CONFIG, NAV_LINKS, PORTFOLIO_PROFILE } from './portfolio';
import { GitHubIcon, LinkedInIcon } from './TechIcons';

export function Footer() {
  const currentYear = 2027;

  return (
    <footer className="py-12 sm:py-14 bg-white dark:bg-[#06080A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Brand */}
          <div className="space-y-1.5">
            <a
              href="#inicio"
              className="font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white inline-block"
            >
              {PORTFOLIO_PROFILE.brandMark}
              <span className="text-[#00A873] dark:text-[#00EFA5]">.</span>
            </a>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {PORTFOLIO_PROFILE.fullName}
            </p>
          </div>

          {/* Navigation links */}
          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              aria-label="Enviar email para Artur Nhanga"
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/50 hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-colors"
            >
              <Mail className="w-[18px] h-[18px]" />
            </a>
            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Artur Nhanga"
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/50 hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-colors"
            >
              <GitHubIcon className="w-[18px] h-[18px]" />
            </a>
            <a
              href={CONTACT_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Artur Nhanga"
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/50 hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-colors"
            >
              <LinkedInIcon className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {currentYear} {PORTFOLIO_PROFILE.fullName}. Todos os direitos reservados.
          </p>
          <p className="text-slate-600 dark:text-slate-400 font-medium">
            {PORTFOLIO_PROFILE.footerPhrase}
          </p>
        </div>
      </div>
    </footer>
  );
}
