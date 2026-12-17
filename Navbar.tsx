import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from './portfolio';
import { useTheme } from './ThemeContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloadingCv, setDownloadingCv] = useState(false);

  const handleDownloadCv = async () => {
    if (downloadingCv) return;
    setDownloadingCv(true);
    try {
      const response = await fetch(PORTFOLIO_PROFILE.cvPdfUrl, {
        credentials: 'same-origin',
      });
      if (!response.ok) {
        throw new Error('Falha ao obter o ficheiro PDF.');
      }
      const buffer = await response.arrayBuffer();
      const header = new Uint8Array(buffer.slice(0, 5));
      const isPdf =
        header[0] === 0x25 &&
        header[1] === 0x50 &&
        header[2] === 0x44 &&
        header[3] === 0x46 &&
        header[4] === 0x2d;

      if (!isPdf) {
        throw new Error('O ficheiro transferido não é um PDF válido.');
      }

      const blob = new Blob([buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = PORTFOLIO_PROFILE.cvFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = PORTFOLIO_PROFILE.cvPdfUrl;
      fallbackLink.download = PORTFOLIO_PROFILE.cvFileName;
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    } finally {
      setDownloadingCv(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#06080A]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-sm dark:shadow-none'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Left: Wordmark AN. */}
        <a
          href="#inicio"
          onClick={() => handleNavClick('inicio')}
          className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5] rounded-md px-1"
          aria-label="Artur Nhanga — Início"
        >
          {PORTFOLIO_PROFILE.brandMark}
          <span className="text-[#00A873] dark:text-[#00EFA5]">.</span>
        </a>

        {/* Center: Desktop navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5] rounded ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#00A873] dark:bg-[#00EFA5] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Theme toggle + Download CV PDF + Mobile trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'
            }
            title={
              theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'
            }
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/12 bg-white/90 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/50 hover:text-[#00A873] dark:hover:text-[#00EFA5] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5] cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadCv}
            disabled={downloadingCv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#19F5B2] dark:text-[#041E15] transition-all duration-150 shadow-sm hover:shadow-[0_0_24px_-4px_rgba(0,239,165,0.45)] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5] dark:focus-visible:ring-offset-[#06080A]"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{downloadingCv ? 'A baixar...' : 'Baixar CV'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/12 bg-white/90 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/50 transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0B0F13]/95 backdrop-blur-md">
          <nav
            aria-label="Navegação mobile"
            className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#00A873]/10 text-[#008F61] dark:bg-[#00EFA5]/10 dark:text-[#00EFA5]'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
