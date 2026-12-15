import { RevealGroup, RevealItem } from '../components/ui/Reveal';
import { motion } from 'motion/react';
const puntos = [
  {
    titulo: 'Lugar Acogedor',
    texto: 'Nuestro estudio está ubicado en una villa cerrada con áreas verdes.',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5">
        <image href="/svg/001-hair-salon.svg" width="24" height="24" />
      </svg>
    ),
  },
  {
    titulo: 'Herramientas Seguras',
    texto: 'Todos los instrumentos que utilizamos están esterilizados.',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5">
        <image href="/svg/002-eyebrow-pencil.svg" width="24" height="24" />
      </svg>
    ),
  },
  {
    titulo: 'Servicio Rápido',
    texto: '¡Consigue tus cejas en tan solo una hora y media!',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5">
        <image href="/svg/016-beauty-salon.svg" width="24" height="24" />
      </svg>
    ),
  },
];

export default function ResultadosExcepcionales() {
  return (
    <section className="bg-[var(--color-abrow-darkbg)] text-white grid grid-cols-1 lg:grid-cols-2 lg:items-center overflow-hidden">
      {/* Columna Texto */}
      <div className="px-6 sm:px-10 lg:pl-10 lg:pr-12 xl:pl-14 xl:pr-16 py-10 sm:py-12 lg:py-4 flex flex-col justify-center relative min-w-0">
        <RevealGroup escalonado={0.1} className="relative z-10 space-y-3 lg:space-y-3 max-w-xl mx-auto lg:mx-0 w-full">
          <RevealItem as="h2" className="font-serif text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl leading-[1.12]">
            Ofreciendo Resultados <span className="italic">Excepcionales</span>{" "}
            en Todo Momento
          </RevealItem>

          <span className="block font-sans text-[10px] tracking-[0.2em] text-white uppercase font-semibold">
            Tu mirada: nuestra pasión
          </span>

          <RevealItem as="p" className="font-sans text-sm sm:text-[15px] text-white/75 leading-relaxed">
            Estilista de cejas profesional altamente capacitada que se
            especializa en las técnicas para dar forma y arreglar las cejas y
            pestañas a la perfección. Utiliza una variedad de herramientas y
            productos para realzar la forma y el arco de las cejas y pestañas,
            rellenar las zonas con menos vello y crear un look personalizado.
          </RevealItem>

          <div className="space-y-2.5 lg:space-y-2.5 pt-0.5">
            {puntos.map((p) => (
              <RevealItem desde="izquierda" key={p.titulo} className="flex items-center gap-3.5">
                <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  {p.icono}
                </div>
                <div>
                  <h4 className="font-serif text-base lg:text-lg leading-snug">
                    {p.titulo}
                  </h4>
                  <p className="font-sans italic text-[13px] text-white/70 leading-snug">
                    {p.texto}
                  </p>
                </div>
              </RevealItem>
            ))}
          </div>

          <RevealItem as="p" className="font-sans text-sm sm:text-[15px] text-white/75 leading-relaxed pt-0.5">
            Nuestra especialista en cejas crea un look impecable y natural que
            dura semanas. Además, te asesora sobre cómo mantener la forma de tus
            cejas y te da consejos para elegir los productos y herramientas
            adecuados.
          </RevealItem>
        </RevealGroup>
      </div>

      {/* Columna Imagen */}
      <div className="relative w-full lg:h-[620px] xl:h-[620px] overflow-hidden min-w-0">
        <motion.img
          initial={{ scale: 1.12, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          src="/img/trabajando.webp"
          alt="Artista trabajando en cejas"
          className="w-full h-auto block lg:h-full lg:object-cover lg:object-[50%_40%]"
        />
      </div>
    </section>
  );
}