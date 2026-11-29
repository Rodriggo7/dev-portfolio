import { personalInfo } from '../data/portfolio';

export default function About() {
  return (
    <section className="px-4 mb-24 scroll-mt-20" id="about">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-1">
          <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em] pb-6 border-b border-white/5 mb-6">
            Sobre mí
          </h2>
          <p className="text-gray-400 text-lg font-normal leading-relaxed mb-6">
            {personalInfo.about}
          </p>
        </div>
        
        {/* Tarjeta lateral de Áreas de Enfoque */}
        <div className="w-full lg:w-80 bg-[var(--color-surface)]/50 border border-white/10 p-6 rounded-xl backdrop-blur-sm">
          <h3 className="text-[var(--color-primary)] font-bold mb-4 uppercase text-xs tracking-widest">
            Áreas de Enfoque
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-[var(--color-primary)]">terminal</span>
              <span>Lógica Backend & APIs REST</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-[var(--color-primary)]">architecture</span>
              <span>Arquitecturas Limpias (MVC)</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-[var(--color-primary)]">database</span>
              <span>Bases de Datos SQL & NoSQL</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-[var(--color-primary)]">design_services</span>
              <span>Integración UI/UX</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}