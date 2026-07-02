import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section className="px-4 mb-24 scroll-mt-20" id="projects">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-white text-[28px] font-bold leading-tight tracking-[-0.015em]">Proyectos Destacados</h2>
        <a className="text-[var(--color-primary)] text-sm font-bold flex items-center gap-2 hover:underline" href="https://github.com/Rodriggo7" target="_blank" rel="noopener noreferrer">
          Ver GitHub <span className="material-symbols-outlined text-sm">open_in_new</span>
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="group bg-[var(--color-surface)] border border-white/5 rounded-xl overflow-hidden hover:border-[var(--color-primary)]/30 transition-all duration-300 flex flex-col h-full">
            
            {/* --- SECCIÓN DE LA IMAGEN CON HOVER --- */}
            <div className="relative h-56 w-full overflow-hidden bg-[#111418]">
              {/* Capa oscura y botón que aparecen al hacer hover */}
              <div className="absolute inset-0 bg-[var(--color-background-dark)]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center backdrop-blur-sm">
                <a 
                  href={project.demo !== "#" ? project.demo : project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg hover:brightness-110"
                >
                  {project.demo !== "#" ? "Ver Demo" : "Ver Código"}
                </a>
              </div>
              
              {/* Imagen de fondo */}
              <div 
                className="h-full w-full bg-cover bg-top transition-transform duration-500 group-hover:scale-105" 
                style={{ backgroundImage: `url('${project.image || '/placeholder.jpg'}')` }}
              ></div>
            </div>
            {/* ---------------------------------------- */}

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 flex-1 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-[var(--color-background-dark)] text-xs font-medium rounded-full text-[var(--color-primary)] border border-[var(--color-primary)]/20">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/5">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
                  <span className="material-symbols-outlined text-lg">code</span>
                </a>
                {project.demo !== "#" && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
                    <span className="material-symbols-outlined text-lg">visibility</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}