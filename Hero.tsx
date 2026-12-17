import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { PORTFOLIO_PROFILE } from './portfolio';
import { TechIcon } from './TechIcons';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 border-b border-slate-200/70 dark:border-white/[0.06]"
    >
      {/* Subtle architectural emerald backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-[#00A873]/10 dark:bg-[#00EFA5]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[360px] h-[360px] rounded-full bg-[#00A873]/[0.05] dark:bg-[#00EFA5]/[0.05] blur-[110px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typographic hierarchy */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#008F61] dark:text-[#00EFA5]">
              {PORTFOLIO_PROFILE.heroKicker}
            </p>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.08] text-slate-950 dark:text-white text-balance">
                Olá, sou{' '}
                <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#008F61] to-[#00A873] dark:from-[#00EFA5] dark:to-[#6EF7CC]">
                  {PORTFOLIO_PROFILE.fullName}
                </span>
              </h1>
              <p className="font-display text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200 tracking-tight">
                {PORTFOLIO_PROFILE.shortRole}
              </p>
            </div>

            <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
              {PORTFOLIO_PROFILE.heroDescription}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#1AF5B2] dark:text-[#041E15] transition-all duration-150 shadow-sm hover:shadow-[0_0_28px_-4px_rgba(0,239,165,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5]"
              >
                <span>Explorar projetos</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.03] text-slate-900 dark:text-white hover:border-[#00A873] dark:hover:border-[#00EFA5]/60 hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5]"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Vamos conversar</span>
              </a>
            </div>
          </div>

          {/* Right Column: Circular Portrait + Floating Tech Cards */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] lg:w-[370px] lg:h-[370px] flex items-center justify-center">
              {/* Animated outer emerald halo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00A873]/25 via-[#00EFA5]/10 to-transparent dark:from-[#00EFA5]/25 dark:via-[#00EFA5]/5 dark:to-transparent blur-xl animate-glow-breathe"
              />

              {/* Subtle precision orbital ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-dashed border-[#00A873]/30 dark:border-[#00EFA5]/25"
              />

              {/* Circular Portrait Frame */}
              <div className="relative w-full h-full rounded-full p-1.5 bg-gradient-to-br from-[#00A873] via-[#00EFA5]/60 to-slate-200 dark:from-[#00EFA5] dark:via-[#00EFA5]/40 dark:to-white/10 shadow-[0_20px_60px_-15px_rgba(0,168,115,0.28)] dark:shadow-[0_20px_70px_-15px_rgba(0,239,165,0.28)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-200 dark:bg-[#0D1114]">
                  <img
                    src={PORTFOLIO_PROFILE.portraitPath}
                    alt="Fotografia profissional de Artur Nhanga"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_18%] transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Floating Tech Card: HTML5 */}
              <div className="animate-float-slow absolute -top-2 -left-2 sm:top-3 sm:-left-6 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0E1418]/90 backdrop-blur-md border border-slate-200 dark:border-white/12 shadow-lg dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]">
                <TechIcon id="html5" className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                  HTML5
                </span>
              </div>

              {/* Floating Tech Card: React */}
              <div className="animate-float-slow-alt absolute top-1/2 -translate-y-1/2 -right-3 sm:-right-7 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0E1418]/90 backdrop-blur-md border border-slate-200 dark:border-white/12 shadow-lg dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]">
                <TechIcon id="react" className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                  React
                </span>
              </div>

              {/* Floating Tech Card: Node.js */}
              <div className="animate-float-slow absolute -bottom-2 left-4 sm:bottom-2 sm:left-0 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0E1418]/90 backdrop-blur-md border border-slate-200 dark:border-white/12 shadow-lg dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]">
                <TechIcon id="nodejs" className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                  Node.js
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
