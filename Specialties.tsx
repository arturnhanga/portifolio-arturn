import React from 'react';
import { Code2, Cpu, Database } from 'lucide-react';
import { SPECIALTY_CATEGORIES } from './portfolio';
import { TechIcon } from './TechIcons';
import { useReveal } from './useReveal';

const CATEGORY_ICON_MAP: Record<string, React.ReactNode> = {
  frontend: <Code2 className="w-5 h-5 text-[#008F61] dark:text-[#00EFA5]" />,
  backend: <Database className="w-5 h-5 text-[#008F61] dark:text-[#00EFA5]" />,
  other: <Cpu className="w-5 h-5 text-[#008F61] dark:text-[#00EFA5]" />,
};

export function Specialties() {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section
      id="especialidades"
      className="py-20 sm:py-24 lg:py-28 border-b border-slate-200/70 dark:border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="max-w-2xl mb-12 sm:mb-14 space-y-3">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#008F61] dark:text-[#00EFA5]">
            Stack Tecnológica
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Especialidades e Ferramentas
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Tecnologias que utilizo para estruturar interfaces modernas, sistemas de back-end e aplicações práticas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIALTY_CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              style={{ transitionDelay: `${index * 80}ms` }}
              className="group relative rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/40 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00A873]/10 dark:bg-[#00EFA5]/10 flex items-center justify-center shrink-0">
                    {CATEGORY_ICON_MAP[category.id]}
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {category.subtitle}
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                {category.items.map((tech) => (
                  <li
                    key={tech.id}
                    className="flex items-center gap-3 py-2 px-3 rounded-xl bg-slate-50/90 dark:bg-white/[0.025] hover:bg-[#00A873]/[0.07] dark:hover:bg-[#00EFA5]/[0.07] transition-colors duration-150"
                  >
                    <TechIcon id={tech.id} className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {tech.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
