import { RevealGroup, RevealItem, Contador } from '../components/ui/Reveal';
export default function Contadores() {
  const stats = [
    { number: "2", title: "Especialistas", subtitle: "trabajando en Lumiere" },
    { number: "40+", title: "lifting realizados", subtitle: "cada mes" },
    { number: "150+", title: "clientes satisfechos", subtitle: "que nos recomiendan" },
    { number: "25+", title: "Microblading", subtitle: "realizados" },
    { number: "5", title: "cursos", subtitle: "de especializacion en estetica" }
  ];

  return (
    <section className="bg-[var(--color-abrow-darkbg2)] text-white py-14 px-6 md:px-12 border-t border-white/5 select-none overflow-hidden">
      <RevealGroup escalonado={0.1} className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 justify-items-center">
        {stats.map((stat, index) => {
          const esUltimoEnMobile = index === stats.length - 1;

          return (
            <RevealItem 
              key={stat.title} 
              className={`flex flex-col items-center text-center space-y-1.5 ${
                esUltimoEnMobile ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <Contador valor={stat.number} className="font-serif text-4xl md:text-5xl text-[var(--color-abrow-cream)] font-light" />
              <span className="font-sans text-[11px] tracking-[0.2em] text-[#C9A7A3] uppercase font-semibold">
                {stat.title}
              </span>
              <p className="font-serif italic text-sm text-white/55">
                {stat.subtitle}
              </p>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}