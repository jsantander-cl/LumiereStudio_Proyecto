import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

function Hero() {
  const [esDesktop, setEsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const actualizarViewport = (e) => setEsDesktop(e.matches);

    setEsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', actualizarViewport);
    return () => mediaQuery.removeEventListener('change', actualizarViewport);
  }, []);

  const redes = [
    { nombre: 'Instagram', url: 'https://www.instagram.com/lumiere.antofagasta/' },
    { nombre: 'Facebook', url: 'https://web.facebook.com/profile.php?id=61574360982174' },
    { nombre: 'Tiktok', url: 'https://www.tiktok.com/@lumiere.antofagasta' },
    { nombre: 'Youtube', url: 'https://www.youtube.com/@lumiereestudio' },
  ];

  return (
    <section className="relative flex flex-col w-full select-none bg-[#3D1D1C]">
      {/* CONTENEDOR WRAPPER (Parallax solo activo en Desktop con md:h-[200vh]) */}
      <div className="relative w-full md:h-[200vh]">
        
        {/* CAPA 1: VÍDEO PRINCIPAL A PANTALLA COMPLETA */}
        <div className="relative md:sticky top-0 w-full h-screen pt-24 pb-8 md:pt-44 md:pb-28 px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between overflow-hidden bg-[#3D1D1C] z-0">
          
          {/* RENDERIZADO CONDICIONAL: descarga SOLO 1 video según el dispositivo y muestra poster inmediato */}
          {!esDesktop ? (
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none block md:hidden">
              <video
                key="video-mobile"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/img/hero.webp"
                onCanPlayThrough={() => window.dispatchEvent(new Event('lumiere-video-ready'))}
                className="w-full h-full object-cover object-center scale-105"
              >
                <source src="/video/1024(2).webm" type="video/webm" />
                <source src="/video/1024(2).mp4" type="video/mp4" />
                Tu navegador no soporta videos HTML5.
              </video>
              <div className="absolute inset-0 bg-black/40 pointer-events-none" />
            </div>
          ) : (
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none hidden md:block">
              <video
                key="video-desktop"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/img/hero.webp"
                onCanPlayThrough={() => window.dispatchEvent(new Event('lumiere-video-ready'))}
                className="w-full h-full object-cover object-center scale-105"
              >
                <source src="/video/1024(1).webm" type="video/webm" />
                <source src="/video/1024(1).mp4" type="video/mp4" />
                Tu navegador no soporta videos HTML5.
              </video>
              <div className="absolute inset-0 bg-black/40 pointer-events-none" />
            </div>
          )}

          {/* Contenido adaptable: Título arriba en mobile, Grid original en desktop */}
          <div className="relative z-10 mx-auto max-w-7xl w-full h-full flex flex-col justify-between items-center md:grid md:grid-cols-[1fr_auto] md:items-center gap-6 md:gap-10">
            
            {/* Bloque de Textos */}
            <div className="w-full text-center md:text-left order-1 md:order-1 pt-2 md:pt-0 max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-[1.15] drop-shadow-lg"
              >
                Lumiere Studio:
                <span className="md:hidden">{' '}</span>
                <span className="hidden md:inline"><br /></span>
                <span className="italic text-[#f5e6e0] font-normal"> El </span>
                Arte
                <br className="md:hidden" />
                <span className="italic text-[#f5e6e0] font-normal"> de Transformar tu </span>
                <br className="hidden md:inline" />
                Mirada
              </motion.h1>

              {/* Redes sociales solo visibles en desktop en su posición original */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
                className="hidden md:flex flex-wrap justify-start gap-6 mt-8"
              >
                {redes.map((red) => (
                  <a
                    key={red.nombre}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[11px] tracking-widest uppercase underline underline-offset-4 text-white/90 hover:text-white transition-colors drop-shadow"
                  >
                    {red.nombre}
                  </a>
                ))}
              </motion.div>
            </div>

            {/* LOGO LUMIERE (Visible en desktop, oculto en mobile) */}
            <div className="hidden md:flex items-center justify-center order-2 w-[160px] sm:w-[220px] md:w-[320px] lg:w-[400px] aspect-square pointer-events-none justify-self-center">
              <motion.img 
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                src="/img/logolumiere.png" 
                alt="Lumiere Logo Sombra" 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

          </div>

          {/* BLOQUE INFERIOR MOBILE: Redes Sociales en Box responsivo horizontal y Mouse */}
          <div className="relative z-10 w-full flex flex-col items-center gap-3 pb-2 md:hidden">
            <div className="flex flex-row justify-between items-center w-full max-w-sm px-2">
              {redes.map((red) => (
                <a
                  key={red.nombre}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[10px] sm:text-[11px] tracking-wider uppercase underline underline-offset-4 text-white/90 hover:text-white transition-colors drop-shadow whitespace-nowrap px-1"
                >
                  {red.nombre}
                </a>
              ))}
            </div>

            {/* Indicador de scroll mobile */}
            <div className="flex flex-col items-center gap-1.5 pointer-events-none opacity-85 mt-1">
              <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-white/80 font-medium drop-shadow">
                Descubre Más
              </span>
              <div className="w-4 h-7 rounded-full border-2 border-white/60 flex justify-center p-1 shadow-sm">
                <div className="w-1 h-1.5 bg-white rounded-full animate-bounce" />
              </div>
            </div>
          </div>

          {/* INDICADOR ANIMADO DE DESKTOP (Original) */}
          <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 pointer-events-none opacity-85">
            <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/80 font-medium drop-shadow">
              Descubre Más
            </span>
            <div className="w-4 h-7 sm:w-6 sm:h-10 rounded-full border-2 border-white/60 flex justify-center p-1 shadow-sm">
              <div className="w-1 h-1.5 sm:h-2.5 bg-white rounded-full animate-bounce" />
            </div>
          </div>

        </div>

        {/* CAPA 2: IMAGEN INFERIOR (Desktop Parallax con Nombre y Especialidad en la esquina inferior derecha) */}
        <div className="hidden md:block absolute bottom-0 left-0 z-20 w-full h-screen overflow-hidden shadow-[0_-30px_60px_rgba(0,0,0,0.9)] bg-[#3D1D1C]">
          <img
            src="/img/hero.webp"
            alt="Aplicación de maquillaje de cejas"
            className="w-full h-full object-cover object-center"
          />
          
          {/* Nombre y Especialista en Estética (Esquina Inferior Derecha con Animación) */}
          <div className="absolute bottom-12 right-12 z-30 text-right pointer-events-none animate-fade-in duration-1000">
            <h3 className="font-serif text-2xl lg:text-3xl text-white tracking-wide font-normal drop-shadow-md">
              Dianella Tapia
            </h3>
            <p className="font-sans text-xs lg:text-sm uppercase tracking-[0.25em] text-white/80 mt-1 font-light drop-shadow">
              Especialista en Estética
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;