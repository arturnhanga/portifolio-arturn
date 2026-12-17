import React from 'react';
import {
  Code2,
  Database,
  Headphones,
  Layers,
  Palette,
  Server,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from './portfolio';
import { useReveal } from './useReveal';

const FOCUS_AREAS = [
  {
    icon: Code2,
    title: 'Desenvolvedor Full Stack',
    desc: 'Front-End, Back-End e APIs',
  },
  {
    icon: Palette,
    title: 'Design UI / UX',
    desc: 'Interfaces intuitivas e funcionais',
  },
  {
    icon: Database,
    title: 'Administrador DBA',
    desc: 'Modelação e gestão de bases de dados',
  },
  {
    icon: Headphones,
    title: 'IT Support',
    desc: 'Suporte técnico e resolução de falhas',
  },
  {
    icon: Layers,
    title: 'Aplicações Web',
    desc: 'Soluções digitais para problemas reais',
  },
  {
    icon: Server,
    title: 'Sistemas & Infraestrutura',
    desc: 'Hardware, software e redes',
  },
];

export function About() {
  const { ref, isVisible } = useReveal(0.12);

  return (
    <section
      id="sobre"
      className="py-20 sm:py-24 lg:py-28 border-b border-slate-200/70 dark:border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Composition */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#00A873]/12 dark:bg-[#00EFA5]/12 blur-3xl"
              />

              <div className="relative flex items-center gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-white/[0.07]">
                <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-[#00A873] to-[#00EFA5] shrink-0">
                  <img
                    src={PORTFOLIO_PROFILE.portraitPath}
                    alt="Retrato de Artur Nhanga"
                    referrerPolicy="no-referrer"
                    className="w-full h-full rounded-full object-cover object-[center_18%]"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {PORTFOLIO_PROFILE.fullName}
                  </h3>
                  <p className="text-sm text-[#008F61] dark:text-[#00EFA5] font-medium">
                    {PORTFOLIO_PROFILE.role}
                  </p>
                </div>
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {FOCUS_AREAS.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div
                      key={area.title}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/[0.06]"
                    >
                      <Icon className="w-4 h-4 text-[#008F61] dark:text-[#00EFA5] mb-2" />
                      <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {area.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                        {area.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Bio Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#008F61] dark:text-[#00EFA5]">
                Sobre Mim
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                Conheça um pouco sobre mim
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#especialidades"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#008F61] dark:text-[#00EFA5] hover:underline underline-offset-4"
              >
                Ver especialidades técnicas
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
                /
              </span>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-[#008F61] dark:hover:text-[#00EFA5] transition-colors"
              >
                Entrar em contacto
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
