import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';

const currentYear = new Date().getFullYear();

function App() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 flex flex-1 justify-center py-5">
          {/* Contenedor que limita el ancho máximo para que no se estire en pantallas gigantes */}
          <div className="layout-content-container flex flex-col w-full max-w-[1024px] flex-1">
            
            <Header />
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            <Contact />
            
            {/* Footer */}
            <footer className="border-t border-white/5 py-10 flex flex-col md:flex-row items-center justify-between gap-6 px-4">
              <div className="flex items-center gap-4 text-white opacity-60">
                <h2 className="text-sm font-bold leading-tight tracking-[-0.015em]">Rodrigo Rivera</h2>
                <p className="text-xs">© {currentYear} Rodrigo Rivera. Todos los derechos reservados.</p>
              </div>
            </footer>

            <BackToTop />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;