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
    <section className="bg-[var(--color-abrow-darkbg)] text-white grid grid-cols-1 lg:grid-cols-2 lg:min-h-[calc(100vh-4rem)] lg:max-h-[820px] overflow-hidden">
      {/* Columna Texto */}
      <div className="px-6 sm:px-10 lg:px-14 xl:px-20 py-12 sm:py-14 lg:py-8 flex flex-col justify-center relative">
        <div className="relative z-10 space-y-3.5 lg:space-y-3 max-w-xl mx-auto lg:mx-0 w-full">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl leading-[1.12]">
            Ofreciendo Resultados <span className="italic">Excepcionales</span> en Todo Momento
          </h2>

          <span className="block font-sans text-[10px] tracking-[0.2em] text-white uppercase font-semibold">
            Tu mirada: nuestra pasión
          </span>

          <p className="font-sans text-xs sm:text-[13px] text-white/70 leading-relaxed">
            Estilista de cejas profesional altamente capacitada que se especializa en las técnicas para dar forma y arreglar las cejas y pestañas a la perfección. Utiliza una variedad de herramientas y productos para realzar la forma y el arco de las cejas y pestañas, rellenar las zonas con menos vello y crear un look personalizado.
          </p>

          <div className="space-y-3 lg:space-y-2.5 pt-1">
            {puntos.map((p) => (
              <div key={p.titulo} className="flex items-center gap-3.5">
                <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  {p.icono}
                </div>
                <div>
                  <h4 className="font-serif text-base lg:text-lg leading-snug">{p.titulo}</h4>
                  <p className="font-sans italic text-xs text-white/60 leading-snug">{p.texto}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="font-sans text-xs sm:text-[13px] text-white/70 leading-relaxed pt-1">
            Nuestra especialista en cejas crea un look impecable y natural que dura semanas. Además, te asesora sobre cómo mantener la forma de tus cejas y te da consejos para elegir los productos y herramientas adecuados.
          </p>
        </div>
      </div>

      {/* Columna Imagen */}
      <div className="relative h-[340px] sm:h-[420px] lg:h-full w-full overflow-hidden">
        <img
          src="/img/trabajando.webp"
          alt="Artista trabajando en cejas"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </section>
  );
} 