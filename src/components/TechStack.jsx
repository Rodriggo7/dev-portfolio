import { stack } from '../data/portfolio';

export default function TechStack() {
  return (
    <section className="px-4 mb-24 scroll-mt-20" id="stack">
      <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em] mb-10 text-center md:text-left">
        Tech Stack
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {stack.map((tech, index) => (
          <div 
            key={index} 
            className="group flex flex-col items-center p-6 bg-[var(--color-surface)] border border-white/5 rounded-xl hover:border-[var(--color-primary)]/50 transition-all duration-300 h-full min-h-[140px]"
          >
            {/* Contenedor del ícono */}
            <div className="flex-1 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[56px] text-gray-500 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--color-primary)]">
                {tech.icon}
              </span>
            </div>
            
            {/* Contenedor del texto */}
            <div className="h-10 flex items-center justify-center">
              <span className="text-sm font-semibold text-gray-400 group-hover:text-[var(--color-primary)] transition-colors text-center leading-tight">
                {tech.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}