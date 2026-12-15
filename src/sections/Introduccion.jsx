import { Reveal } from '../components/ui/Reveal';
import { HashLink } from 'react-router-hash-link';

export default function Introduccion() {
  return (
    <section id="sobre-nosotros" className="scroll-mt-20 bg-[var(--color-abrow-nude)] py-10 md:py-20 px-6 md:px-12 lg:px-24 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 relative z-10">
        
        <Reveal desde="izquierda" className="space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-[var(--color-abrow-dark)] leading-tight">
            Libera el Poder de tu Mirada con los Expertos de{' '}
            <span className="italic text-[var(--color-abrow-muted)] font-normal">LUMIERE</span>
          </h2>
          <span className="block font-sans text-[10px] tracking-[0.2em] text-[var(--color-abrow-muted)] uppercase font-semibold">
            LUMIERE — cejas y pestañas perfectas, tú perfecta
          </span>
        </Reveal>

        <Reveal desde="derecha" retraso={0.15} className="space-y-4 md:space-y-6 font-sans text-sm md:text-[15px] text-[var(--color-abrow-muted)] leading-relaxed">
          <p>
            ¡Bienvenido al estudio de cejas más prestigioso de la ciudad de Antofagasta! Nuestro experimentado equipo de expertos se especializa en crear cejas y pestañas personalizadas de aspecto natural que enmarcan perfectamente tu rostro.
          </p>
          <p>
            Desde el diseño y tinte de cejas hasta el maquillaje permanente y la aplicación de maquillaje, brindamos el más alto nivel de atención a todos nuestros clientes.
          </p>
          <p className="font-serif text-[var(--color-abrow-dark)] text-sm md:text-base pt-2">
            INICIA:{' '}
            <HashLink smooth to="/#servicios" className="italic underline underline-offset-4 hover:text-[var(--color-abrow-muted)] transition-colors">
              Corrección de cejas
            </HashLink>{' '}
            <HashLink smooth to="/#servicios" className="italic underline underline-offset-4 ml-4 hover:text-[var(--color-abrow-muted)] transition-colors">
              Corrección de pestañas
            </HashLink>
          </p>
        </Reveal>

      </div>
    </section>
  );
}