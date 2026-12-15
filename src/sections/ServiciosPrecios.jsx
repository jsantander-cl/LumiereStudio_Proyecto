import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { supabase } from '../lib/supabaseClient';

const ORDEN_DESEADO = [
  'perfilado de cejas',
  'microblading',
  'limpieza facial',
  'lifting coreano',
  'laminación de cejas',
  'laminacion de cejas',
  'corrección de cejas para hombres',
  'correccion de cejas para hombres',
];

const FilaTratamiento = ({ nombre, precio, desc }) => (
  <RevealItem className="group flex flex-col space-y-2 pb-4 border-b border-gray-200/80 hover:border-[var(--color-abrow-muted)]/60 transition-colors duration-500">
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="font-serif text-lg md:text-xl text-[var(--color-abrow-dark)]">
        {nombre}
      </h3>
      <span className="font-serif text-lg md:text-xl text-[var(--color-abrow-dark)] font-normal whitespace-nowrap">
        {precio}
      </span>
    </div>
    {desc && (
      <p className="font-sans text-[13px] sm:text-sm text-[var(--color-abrow-muted)] leading-relaxed">
        {desc}
      </p>
    )}
  </RevealItem>
);

export default function ServiciosPrecios() {
  const [tratamientos, setTratamientos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function obtenerServicios() {
      const { data, error } = await supabase
        .from('servicios')
        .select('*')
        .neq('activo', false)
        .order('orden', { ascending: true });

      if (!error && data) {
        // Excluir los "Pack:" correspondientes a Gift Cards
        const soloServicios = data.filter((s) => {
          const nombreNormalizado = (s.nombre || '').toLowerCase().trim();
          return !nombreNormalizado.startsWith('pack');
        });

        const ordenados = [...soloServicios].sort((a, b) => {
          if (a.orden !== undefined && b.orden !== undefined && a.orden !== b.orden) {
            return a.orden - b.orden;
          }
          const idxA = ORDEN_DESEADO.indexOf((a.nombre || '').toLowerCase().trim());
          const idxB = ORDEN_DESEADO.indexOf((b.nombre || '').toLowerCase().trim());
          const posA = idxA !== -1 ? idxA : 99;
          const posB = idxB !== -1 ? idxB : 99;
          return posA - posB;
        });

        const formateados = ordenados.map((s) => ({
          id: s.id,
          nombre: s.nombre,
          precio: s.precio ? `$${s.precio.toLocaleString('es-CL')}` : '$0',
          desc: s.descripcion || '',
        }));

        setTratamientos(formateados);
      }

      setCargando(false);
    }

    obtenerServicios();
  }, []);

  return (
    <section id="servicios" className="scroll-mt-20 bg-white py-5 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Encabezado */}
        <Reveal className="text-center space-y-4">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-abrow-dark)]">
            Nuestros Especialistas Tienen Todos los Tratamientos que{' '}
            <span className="italic text-[var(--color-abrow-muted)] font-normal">Necesitas</span> para Lucir Radiante.
          </h2>
          <span className="block font-sans text-[10px] tracking-[0.2em] text-[var(--color-abrow-muted)] uppercase font-semibold">
            Luce siempre como una reina
          </span>
        </Reveal>

        {/* Grid de precios dinámico conectado a Supabase */}
        {cargando ? (
          <p className="text-center text-xs text-[var(--color-abrow-muted)] py-8 font-sans">
            Cargando tratamientos...
          </p>
        ) : (
          <RevealGroup escalonado={0.07} className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 max-w-5xl mx-auto">
            {tratamientos.map((t) => (
              <FilaTratamiento key={t.id || t.nombre} {...t} />
            ))}
          </RevealGroup>
        )}

        {/* 3 tarjetas: Gift Cards / Master Classes / CTA */}
        <RevealGroup escalonado={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta 1: Gift Cards -> Redirecciona a #gift-cards */}
          <RevealItem>
          <HashLink
            smooth
            to="/#gift-cards"
            className="relative aspect-[3/4] overflow-hidden group block cursor-pointer"
          >
            <img
              src="/img/giftcardlumiere.webp"
              alt="Gift Cards"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white py-5 text-center shadow-sm">
              <h4 className="font-serif text-xl text-[var(--color-abrow-dark)]">Gift Cards</h4>
              <span className="font-sans text-[10px] tracking-widest text-[var(--color-abrow-muted)] uppercase block mt-1 group-hover:tracking-[0.25em] transition-all duration-500">
                MÁS INFORMACIÓN
              </span>
            </div>
          </HashLink>
          </RevealItem>

          {/* Tarjeta 2: Otros Servicios / Master Classes -> Redirecciona a #master-classes */}
          <RevealItem>
          <HashLink
            smooth
            to="/#master-classes"
            className="relative aspect-[3/4] overflow-hidden group block cursor-pointer"
          >
            <img
              src="/img/masinfo.webp"
              alt="Otros Servicios"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white py-5 text-center shadow-sm">
              <h4 className="font-serif text-xl text-[var(--color-abrow-dark)]">Otros servicios</h4>
              <span className="font-sans text-[10px] tracking-widest text-[var(--color-abrow-muted)] uppercase block mt-1 group-hover:tracking-[0.25em] transition-all duration-500">
                MÁS INFORMACIÓN
              </span>
            </div>
          </HashLink>
          </RevealItem>

          {/* Tarjeta 3: CTA Reserva */}
          <RevealItem className="bg-[var(--color-abrow-dark)] text-white aspect-[3/4] flex flex-col items-center justify-center text-center px-8 space-y-4">
            <div className="w-25">
              <img src="/img/cejasblanca.webp" alt="Cejas Perfectas" className="w-full h-full object-contain" />
            </div>
            <h4 className="font-serif text-2xl leading-snug">
              ¡Descubre el Poder de unas <span className="italic">Cejas Perfectas!</span>
            </h4>
            <p className="font-sans text-sm text-white/75">¡Reserve su cita hoy mismo!</p>
            <Link
              to="/agenda"
              className="bg-white text-[var(--color-abrow-dark)] px-6 py-3 font-sans text-[10px] uppercase tracking-widest hover:bg-white/90 transition-all"
            >
              Reserva ahora
            </Link>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}