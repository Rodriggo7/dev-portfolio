import { stack } from '../data/portfolio';

export default function TechStack() {
  return (
    <section className="px-4 mb-24 scroll-mt-20" id="stack">
      <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em] mb-10 text-center md:text-left">
        Tech Stack
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stack.map((tech) => (
          <div
            key={tech.name}
            className="group flex min-h-[150px] flex-col items-center rounded-xl border border-white/5 bg-[var(--color-surface)] p-4 transition-all duration-300 hover:border-[var(--color-primary)]/50 md:p-6"
          >
            {/* Contenedor del ícono */}
            <div className="mb-3 flex flex-1 items-center justify-center">
              <span className="material-symbols-outlined text-[48px] text-gray-500 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--color-primary)] md:text-[56px]">
                {tech.icon}
              </span>
            </div>

            {/* Contenedor del texto */}
            <div className="flex min-h-10 items-center justify-center">
              <span className="break-words text-center text-xs font-semibold leading-snug text-gray-400 transition-colors group-hover:text-[var(--color-primary)] sm:text-sm">
                {tech.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
