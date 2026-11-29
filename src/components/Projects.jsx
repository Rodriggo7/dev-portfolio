import { useState } from 'react';
import { projects } from '../data/portfolio';

const TYPE_STYLES = {
  'Proyecto profesional':
    'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  'Proyecto académico':
    'border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary)]',
  'Challenge de práctica':
    'border-amber-400/30 bg-amber-500/10 text-amber-300',
};

function ProjectThumb({ project }) {
  const [failed, setFailed] = useState(false);
  const showFallback = !project.image || failed;

  return (
    <div className="relative h-48 w-full overflow-hidden bg-[#111418] sm:h-56">
      {!showFallback && (
        <img
          src={project.image}
          alt={`Captura de ${project.title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {showFallback && (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,rgba(43,140,238,0.16),transparent_55%),linear-gradient(160deg,#16202b,#0d1319)]">
          <span className="material-symbols-outlined text-4xl text-[var(--color-primary)]/70">
            {project.icon ?? 'terminal'}
          </span>
          <span className="max-w-[80%] text-center text-sm font-semibold leading-snug text-white/45">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="px-4 mb-24 scroll-mt-20" id="projects">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em]">
          Proyectos Destacados
        </h2>
        <a
          className="text-[var(--color-primary)] text-sm font-bold flex items-center gap-2 hover:underline"
          href="https://github.com/Rodriggo7"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver GitHub <span className="material-symbols-outlined text-sm">open_in_new</span>
        </a>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => {
          const hasRepo = Boolean(project.github);
          const hasDemo = Boolean(project.demo);
          const hasLinks = hasRepo || hasDemo;
          const primaryHref = hasDemo ? project.demo : project.github;

          return (
            <article
              key={project.title}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/5 bg-[var(--color-surface)] transition-all duration-300 hover:border-[var(--color-primary)]/30"
            >
              <div className="relative">
                <ProjectThumb project={project} />

                {project.type && (
                  <span
                    className={`absolute left-3 top-3 z-20 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm ${
                      TYPE_STYLES[project.type] ??
                      'border-white/10 bg-black/50 text-white/70'
                    }`}
                  >
                    {project.type}
                  </span>
                )}

                {hasLinks && (
                  <div className="absolute inset-0 z-10 flex items-end justify-center bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[var(--color-primary)] px-5 py-2 text-sm font-bold text-white shadow-lg transition-all hover:brightness-110"
                    >
                      {hasDemo ? project.demoLabel ?? 'Ver Demo' : 'Ver Código'}
                    </a>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-[var(--color-primary)]">
                  {project.title}
                </h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-400 line-clamp-5">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-background-dark)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {hasLinks && (
                  <div className="mt-auto flex items-center gap-6 border-t border-white/5 pt-4">
                    {hasRepo && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Repositorio de ${project.title}`}
                        className="flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-white"
                      >
                        <span className="material-symbols-outlined text-lg">code</span>
                        Código
                      </a>
                    )}
                    {hasDemo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Sitio de ${project.title}`}
                        className="ml-auto flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-white"
                      >
                        <span className="material-symbols-outlined text-lg">visibility</span>
                        Demo
                      </a>
                    )}
                  </div>
                )}

                {project.demoNote && (
                  <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-snug text-gray-500">
                    <span className="material-symbols-outlined text-[14px]">info</span>
                    {project.demoNote}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
