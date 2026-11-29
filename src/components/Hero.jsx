import { personalInfo } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="mb-16 mt-8">
      <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row relative">
        
        {/* Decoración de fondo */}
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-[var(--color-primary)]/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        {/* Imagen principal */}
        <div 
          className="w-full max-w-[320px] mx-auto lg:mx-0 shrink-0 bg-top bg-no-repeat aspect-[4/5] bg-cover rounded-xl relative z-10 border border-white/10 overflow-hidden shadow-2xl"
          style={{ backgroundImage: "url('/foto-cv.JPG')" }}
        >
          {/* Capa superpuesta */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111418] to-transparent opacity-60 lg:hidden"></div>
        </div>
        
        {/* Contenido de texto */}
        <div className="flex flex-col gap-6 sm:min-w-[400px] sm:gap-8 lg:justify-center relative z-10">
          <div className="flex flex-col gap-2 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-[var(--color-primary)]"></span>
              <span className="text-[var(--color-primary)] text-xs font-bold tracking-widest uppercase">
                Disponible para contratar
              </span>
            </div>
            
            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
              {personalInfo.role}
            </h1>
            
            <h2 className="text-gray-400 text-sm font-normal leading-relaxed sm:text-base max-w-md mt-2">
              Construyendo sistemas escalables y experiencias fluidas. Apasionado por el código estructurado, las buenas prácticas de arquitectura y la resolución innovadora de problemas.
            </h2>
          </div>
          
          {/* Botones de acción */}
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects"
              className="flex flex-1 sm:flex-none cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 sm:min-w-[140px] sm:h-12 sm:px-5 bg-[var(--color-primary)] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:brightness-110 hover:shadow-[0_0_15px_rgba(43,140,238,0.4)] transition-all" 
            >
              <span className="truncate">Ver Proyectos</span>
            </a>
            <a 
              href="#contact"
              className="flex flex-1 sm:flex-none cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 sm:min-w-[140px] sm:h-12 sm:px-5 border border-white/20 text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/5 transition-all" 
            >
              <span className="truncate">Contactar</span>
            </a>
          </div>
        </div>
        
      </div>
    </section>
  );
}
