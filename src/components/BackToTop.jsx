import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Detectar el scroll de la ventana
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    // Limpieza del event listener
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Función para subir
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-primary)] text-white shadow-[0_0_15px_rgba(43,140,238,0.4)] hover:brightness-110 hover:-translate-y-1 transition-all duration-300"
          aria-label="Volver arriba"
        >
          <span className="material-symbols-outlined">arrow_upward</span>
        </button>
      )}
    </>
  );
}