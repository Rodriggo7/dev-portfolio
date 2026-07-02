import { useState } from 'react';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  // Manejo de estados para el formulario y el modal
  const [status, setStatus] = useState(''); // '', 'submitting', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xdarpzba", {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section className="px-4 mb-20 scroll-mt-20" id="contact">
      <div className="bg-[var(--color-surface)] border border-white/5 rounded-2xl p-8 md:p-12 relative overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-white text-3xl font-bold mb-4">Trabajemos juntos</h2>
            <p className="text-gray-400 mb-8 max-w-sm">
              Actualmente estoy buscando mi primera oportunidad profesional en IT. Ya sea que tengas una consulta o simplemente quieras saludar, ¡intentaré responderte lo antes posible!
            </p>
            <div className="space-y-6">
              <a className="flex items-center gap-4 text-gray-300 hover:text-[var(--color-primary)] transition-colors" href={`mailto:${personalInfo.email}`}>
                <span className="size-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <span className="material-symbols-outlined">mail</span>
                </span>
                <span className="font-medium">{personalInfo.email}</span>
              </a>
              <div className="flex items-center gap-4 text-gray-300">
                <span className="size-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <span className="material-symbols-outlined">location_on</span>
                </span>
                <span className="font-medium">{personalInfo.location} (Remoto / Presencial)</span>
              </div>
              <div className="flex gap-4 pt-4">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="size-10 rounded-lg border border-white/10 flex items-center justify-center hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
                  <span className="material-symbols-outlined text-lg">code</span>
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="size-10 rounded-lg border border-white/10 flex items-center justify-center hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
                  <span className="material-symbols-outlined text-lg">work</span>
                </a>
              </div>
            </div>
          </div>

          {/* Formulario conectado a la función handleSubmit */}
          <form onSubmit={handleSubmit} className="space-y-4 relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Nombre</label>
                <input name="name" className="bg-[#111418] border border-white/10 rounded-lg focus:outline-none focus:border-[var(--color-primary)] text-sm p-3" placeholder="Tu nombre" type="text" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Email</label>
                <input name="email" className="bg-[#111418] border border-white/10 rounded-lg focus:outline-none focus:border-[var(--color-primary)] text-sm p-3" placeholder="tu@email.com" type="email" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Asunto</label>
              <input name="subject" className="bg-[#111418] border border-white/10 rounded-lg focus:outline-none focus:border-[var(--color-primary)] text-sm p-3" placeholder="Propuesta laboral / Consulta" type="text" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Mensaje</label>
              <textarea name="message" className="bg-[#111418] border border-white/10 rounded-lg focus:outline-none focus:border-[var(--color-primary)] text-sm p-3 min-h-[120px]" placeholder="¿En qué te puedo ayudar?" rows="4" required></textarea>
            </div>
            <button 
              disabled={status === 'submitting'}
              className="w-full bg-[var(--color-primary)] hover:brightness-110 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed" 
              type="submit"
            >
              <span>{status === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}</span>
              {!status && <span className="material-symbols-outlined text-sm">send</span>}
              {status === 'submitting' && <span className="material-symbols-outlined text-sm animate-spin">hourglass_empty</span>}
            </button>
          </form>

        </div>
      </div>

      {/* Modal de Éxito / Error */}
      {(status === 'success' || status === 'error') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--color-surface)] border border-white/10 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl transform transition-all">
            
            {status === 'success' ? (
              <>
                <span className="material-symbols-outlined text-6xl text-green-400 mb-4">check_circle</span>
                <h3 className="text-xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                <p className="text-gray-400 text-sm mb-6">Gracias por contactarme. Te responderé a la brevedad.</p>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-6xl text-red-400 mb-4">error</span>
                <h3 className="text-xl font-bold text-white mb-2">Hubo un error</h3>
                <p className="text-gray-400 text-sm mb-6">No se pudo enviar el mensaje. Por favor, inténtalo de nuevo o contáctame directo por email.</p>
              </>
            )}

            <button 
              onClick={() => setStatus('')}
              className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-2.5 rounded-lg transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}