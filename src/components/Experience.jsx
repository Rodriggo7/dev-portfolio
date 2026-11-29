import { experience, education } from '../data/portfolio';

export default function Experience() {
  return (
    <section className="px-4 mb-24 scroll-mt-20" id="experience">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Experiencia Laboral */}
        <div>
          <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em] mb-10 flex items-center gap-3">
            <span className="material-symbols-outlined text-[var(--color-primary)]">work</span>
            Experiencia
          </h2>
          <div className="space-y-8 relative before:absolute before:left-0 before:top-2 before:bottom-0 before:w-[1px] before:bg-white/10 ml-2 pl-8">
            {experience.map((exp, index) => (
              <div key={index} className="relative">
                <div className={`absolute -left-[37px] top-1 size-4 rounded-full border-4 border-[#111418] ${index === 0 ? 'bg-[var(--color-primary)]' : 'bg-white/20'}`}></div>
                <div className="flex justify-between items-start mb-1 flex-col sm:flex-row sm:items-center gap-1">
                  <h3 className="min-w-0 text-lg font-bold">{exp.role}</h3>
                  <span className={`shrink-0 whitespace-nowrap text-xs font-bold px-2 py-1 rounded mt-1 sm:mt-0 ${index === 0 ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'text-gray-500 bg-white/5'}`}>
                    {exp.date}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-3 italic">{exp.company}</p>
                <p className="text-sm text-gray-400">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Educación */}
        <div>
          <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em] mb-10 flex items-center gap-3">
            <span className="material-symbols-outlined text-[var(--color-primary)]">school</span>
            Educación
          </h2>
          <div className="space-y-8 relative before:absolute before:left-0 before:top-2 before:bottom-0 before:w-[1px] before:bg-white/10 ml-2 pl-8">
            {education.map((edu, index) => (
              <div key={index} className="relative">
                <div className={`absolute -left-[37px] top-1 size-4 rounded-full border-4 border-[#111418] ${index === 0 ? 'bg-[var(--color-primary)]' : 'bg-white/20'}`}></div>
                <div className="flex justify-between items-start mb-1 flex-col sm:flex-row sm:items-center gap-1">
                  <h3 className="min-w-0 text-lg font-bold">{edu.degree}</h3>
                  <span className={`shrink-0 whitespace-nowrap text-xs font-bold px-2 py-1 rounded mt-1 sm:mt-0 ${index === 0 ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'text-gray-500 bg-white/5'}`}>
                    {edu.date}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-3 italic">{edu.institution}</p>
                <p className="text-sm text-gray-400">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
