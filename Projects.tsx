import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, ExternalLink, Maximize2, X } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from './portfolio';
import { useReveal } from './useReveal';

function ProjectCard({
  project,
  index,
  onPreview,
}: {
  project: ProjectItem;
  index: number;
  onPreview: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      style={{ transitionDelay: `${index * 90}ms` }}
      className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0D1114] border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none hover:border-[#00A873]/50 dark:hover:border-[#00EFA5]/45 transition-all duration-200 hover:-translate-y-1 flex flex-col"
    >
      {/* Screenshot preview stage */}
      <div className="relative h-[300px] sm:h-[330px] w-full overflow-hidden bg-slate-100/90 dark:bg-[#080B0E] border-b border-slate-200/80 dark:border-white/[0.06] p-4 sm:p-5 flex items-center justify-center">
        {/* Subtle per-project accent top hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] z-10 opacity-85"
          style={{ backgroundColor: project.accentHex }}
        />

        {/* Subtle radial studio glow matching project identity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-45"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${project.accentHex}22 0%, transparent 68%)`,
          }}
        />

        {!imgError ? (
          <div className="relative h-full max-w-full rounded-xl overflow-hidden bg-white dark:bg-[#0D1114] ring-1 ring-slate-900/10 dark:ring-white/12 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.22)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-[1.02]">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-auto max-w-full object-contain block"
            />
          </div>
        ) : (
          <div className="w-full h-full rounded-xl flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#0D1114] dark:to-[#131A20]">
            <span
              className="font-mono-num text-2xl font-bold mb-1"
              style={{ color: project.accentHex }}
            >
              {project.number}
            </span>
            <span className="font-display text-base font-semibold text-slate-800 dark:text-slate-200">
              {project.title}
            </span>
          </div>
        )}

        {/* Scrim & preview trigger */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4 z-10">
          <span className="text-xs font-medium text-white/95 drop-shadow-sm">
            {project.accentLabel}
          </span>
          <button
            type="button"
            onClick={() => onPreview(project)}
            aria-label={`Ampliar pré-visualização de ${project.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 hover:bg-black/90 text-white text-xs font-medium backdrop-blur-sm transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Ampliar</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-3.5">
          {/* Unboxed clean metadata */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span
              className="font-mono-num font-semibold"
              style={{ color: project.accentHex }}
            >
              Projeto {project.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {project.title}
          </h3>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>
        </div>

        <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
          {/* Tech tags */}
          <div className="flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/[0.08] whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-3">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#19F5B2] dark:text-[#041E15] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5]"
              >
                <span>Ver projeto</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onPreview(project)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#19F5B2] dark:text-[#041E15] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A873] dark:focus-visible:ring-[#00EFA5]"
              >
                <span>Ver projeto</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { ref, isVisible } = useReveal(0.08);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projetos"
      className="py-20 sm:py-24 lg:py-28 border-b border-slate-200/70 dark:border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#008F61] dark:text-[#00EFA5]">
              Portfólio Selecionado
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              Projetos Desenvolvidos
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Aplicações criadas para resolver desafios reais em suporte técnico, educação tecnológica, gestão financeira e utilidade pública.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onPreview={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Preview / Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-white dark:bg-[#0D1114] border border-slate-200 dark:border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span
                  className="font-mono-num font-semibold"
                  style={{ color: selectedProject.accentHex }}
                >
                  Projeto {selectedProject.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar pré-visualização"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[82vh] overflow-y-auto">
              <div className="bg-slate-100 dark:bg-[#07090C] border-b border-slate-200 dark:border-white/10 p-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[420px] object-contain mx-auto rounded-lg"
                />
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-slate-950 dark:text-white"
                >
                  {selectedProject.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {selectedProject.url ? (
                  <div className="pt-2">
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#00A873] hover:bg-[#008F61] text-white dark:bg-[#00EFA5] dark:hover:bg-[#19F5B2] dark:text-[#041E15] transition-colors"
                    >
                      <span>Abrir projeto online</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <div className="mt-2 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 flex items-start gap-2.5 text-sm text-amber-800 dark:text-amber-300">
                    <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>
                      O link público deste projeto será adicionado posteriormente. Pode consultar acima a pré-visualização da interface.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
