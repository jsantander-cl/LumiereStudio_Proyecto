import { useId } from 'react'

// ---------------------------------------------------------------------------
// Contorno orgánico del sello de cera: círculo irregular con pequeños derrames
// ---------------------------------------------------------------------------
function contornoCera() {
  const puntos = []
  const n = 90
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    let r = 41.5 + 1.6 * Math.sin(3 * a + 0.4) + 1.1 * Math.sin(7 * a + 1.3) + 0.6 * Math.sin(13 * a)
    // Derrames de cera en tres puntos del borde
    ;[0.7, 2.6, 4.6].forEach((c, k) => {
      const d = Math.atan2(Math.sin(a - c), Math.cos(a - c))
      r += [4.2, 3.1, 3.6][k] * Math.exp(-(d * d) / 0.035)
    })
    puntos.push(`${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`)
  }
  return `M${puntos.join(' L')} Z`
}
const CONTORNO_CERA = contornoCera()

// Línea de quiebre (en % del sello) compartida por las dos mitades y la grieta
const QUIEBRE = [
  [53, 0], [47, 18], [56, 33], [45, 50], [55, 64], [47, 80], [51, 100],
]
const clipIzq = `polygon(0 0, ${QUIEBRE.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 0 100%)`
const clipDer = `polygon(100% 0, ${QUIEBRE.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 100% 100%)`

function CeraSVG({ uid }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible">
      <defs>
        <radialGradient id={`${uid}-cera`} cx="40%" cy="34%" r="75%">
          <stop offset="0" stopColor="#B0232F" />
          <stop offset="0.45" stopColor="#8A1621" />
          <stop offset="0.8" stopColor="#5E0C15" />
          <stop offset="1" stopColor="#40060D" />
        </radialGradient>
        <radialGradient id={`${uid}-hundido`} cx="46%" cy="42%" r="56%">
          <stop offset="0" stopColor="#821520" />
          <stop offset="0.8" stopColor="#6A0F19" />
          <stop offset="1" stopColor="#560B14" />
        </radialGradient>
        {/* Borde orgánico: la cera no se esparce en un círculo perfecto */}
        <filter id={`${uid}-organico`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
        {/* Volumen real: la forma se convierte en relieve y una luz superior izquierda produce el brillo */}
        <filter id={`${uid}-relieve`} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="alto" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="poro" />
          <feComposite in="poro" in2="alto" operator="arithmetic" k1="0" k2="0.06" k3="1" k4="0" result="superficie" />
          <feSpecularLighting in="superficie" surfaceScale="4" specularConstant="0.55" specularExponent="32" lightingColor="#FFE2DC" result="brillo">
            <fePointLight x="18" y="8" z="55" />
          </feSpecularLighting>
          <feComposite in="brillo" in2="SourceAlpha" operator="in" result="brilloRecortado" />
          <feDiffuseLighting in="superficie" surfaceScale="4" diffuseConstant="1" lightingColor="#FFFFFF" result="luz">
            <feDistantLight azimuth="225" elevation="55" />
          </feDiffuseLighting>
          <feComposite in="SourceGraphic" in2="luz" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="sombreado" />
          <feComposite in="sombreado" in2="brilloRecortado" operator="arithmetic" k1="0" k2="1" k3="0.38" k4="0" />
        </filter>
        {/* Sombra interior del hundimiento que deja el timbre */}
        <filter id={`${uid}-huella`} x="-10%" y="-10%" width="120%" height="120%">
          <feOffset in="SourceAlpha" dx="0.8" dy="1.6" result="desplazada" />
          <feGaussianBlur in="desplazada" stdDeviation="1.4" result="difusa" />
          <feComposite in="SourceAlpha" in2="difusa" operator="out" result="borde" />
          <feFlood floodColor="#1E0206" floodOpacity="0.75" />
          <feComposite in2="borde" operator="in" result="sombra" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="sombra" />
          </feMerge>
        </filter>
        <path id={`${uid}-arco`} d="M50 50 m-23 0 a23 23 0 1 1 46 0 a23 23 0 1 1 -46 0" />
      </defs>

      {/* Película fina de cera derramada alrededor (más translúcida y oscura) */}
      <path
        d={CONTORNO_CERA}
        transform="translate(50 50) scale(1.07) translate(-50 -50)"
        fill="#4E0810"
        fillOpacity="0.55"
        filter={`url(#${uid}-organico)`}
      />

      {/* Masa de cera con volumen e iluminación */}
      <g filter={`url(#${uid}-relieve)`}>
        <path d={CONTORNO_CERA} fill={`url(#${uid}-cera)`} filter={`url(#${uid}-organico)`} />
        {/* Labio levantado alrededor de la huella */}
        <circle cx="50" cy="50" r="32.5" fill="none" stroke="#8E1823" strokeWidth="3.2" />
      </g>

      {/* Huella del timbre: plana y hundida */}
      <circle cx="50" cy="50" r="30" fill={`url(#${uid}-hundido)`} filter={`url(#${uid}-huella)`} />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#C4404B" strokeOpacity="0.35" strokeWidth="0.6" transform="translate(0.4 0.8)" />

      {/* Leyenda circular grabada */}
      <text fontSize="5" letterSpacing="1.6" fill="#2A0308" fillOpacity="0.9" fontFamily="Montserrat, sans-serif" fontWeight="600">
        <textPath href={`#${uid}-arco`}>LUMIERE · STUDIO · LUMIERE · STUDIO ·</textPath>
      </text>
      <circle cx="50" cy="50" r="18.5" fill="none" stroke="#2E040A" strokeOpacity="0.35" strokeWidth="0.5" />

      {/* Monograma grabado: sombra arriba (hundido) y luz en el borde inferior */}
      <g fontFamily="'Playfair Display', serif" fontStyle="italic" fontSize="28" textAnchor="middle">
        <text x="50.3" y="59.9" fill="#D9545F" fillOpacity="0.45">L</text>
        <text x="49.7" y="58.7" fill="#1E0206" fillOpacity="0.7">L</text>
        <text x="50" y="59.3" fill="#6E1019">L</text>
      </g>

      {/* Pequeño destello en el labio, donde la cera es más brillante */}
      <ellipse cx="30" cy="25" rx="5" ry="1.6" transform="rotate(-38 30 25)" fill="#FFFFFF" fillOpacity="0.4" />
    </svg>
  )
}

/**
 * Sello de cera de vela.
 * estado: 'entero' | 'quebrando' | 'estampando' | 'oculto'
 */
export function SelloCera({ estado, onClick }) {
  const uid = useId().replace(/:/g, '')
  const quebrando = estado === 'quebrando'
  const oculto = estado === 'oculto'
  const activo = estado === 'entero' || estado === 'estampando'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Romper el sello de cera y abrir el sobre"
      disabled={!activo}
      className={`sello-cera group relative w-[92px] h-[92px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C786] rounded-full cursor-pointer disabled:cursor-default ${
        estado === 'estampando' ? 'animate-estampar-sello' : ''
      } ${quebrando ? 'animate-presionar-sello' : ''}`}
      style={{
        opacity: oculto ? 0 : 1,
        pointerEvents: activo ? 'auto' : 'none',
        filter: 'drop-shadow(0 6px 6px rgba(30,4,8,0.55)) drop-shadow(0 1px 1px rgba(0,0,0,0.4))',
      }}
    >
      {/* Halo que invita a tocar */}
      {activo && (
        <span className="absolute -inset-3 rounded-full bg-[#E6C786]/20 blur-md animate-pulse pointer-events-none" />
      )}

      <span className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.04] group-active:scale-95">
        {/* Entero se dibuja de una pieza (sin costura); solo al quebrarse se divide en dos mitades */}
        {quebrando ? (
          <>
            <span className="absolute inset-0 animate-mitad-izq" style={{ clipPath: clipIzq }}>
              <CeraSVG uid={`${uid}a`} />
            </span>
            <span className="absolute inset-0 animate-mitad-der" style={{ clipPath: clipDer }}>
              <CeraSVG uid={`${uid}b`} />
            </span>
          </>
        ) : (
          <span className="absolute inset-0">
            <CeraSVG uid={`${uid}a`} />
          </span>
        )}

        {/* Grieta luminosa que aparece justo antes de partirse */}
        {quebrando && (
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-grieta pointer-events-none">
            <polyline
              points={QUIEBRE.map(([x, y]) => `${x},${y}`).join(' ')}
              fill="none"
              stroke="#FFD9A0"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Esquirlas de cera */}
        {quebrando &&
          [
            [-30, -26, 4], [26, -34, 3], [38, 6, 3.5], [-40, 10, 3], [-12, 38, 2.5], [18, 30, 2.5],
          ].map(([dx, dy, s], i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 rounded-[40%] bg-[#8E1A24] animate-esquirla"
              style={{ width: s, height: s, '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${140 + i * 15}ms` }}
            />
          ))}
      </span>
    </button>
  )
}

// ---------------------------------------------------------------------------
// Listón de satén plano: color casi uniforme, trama fina de hilos y brillo suave estático
// ---------------------------------------------------------------------------
export function ListonSaten({ orientacion = 'h', className = '', style }) {
  const h = orientacion === 'h'
  // a lo largo del listón / a lo ancho del listón
  const largo = h ? '90deg' : '180deg'
  const ancho = h ? '180deg' : '90deg'
  return (
    <div
      className={`absolute ${className}`}
      style={{
        backgroundImage: [
          // Hilos de la trama, paralelos al largo del listón
          `repeating-linear-gradient(${ancho}, rgba(255,250,235,0.07) 0 1px, rgba(90,60,25,0.05) 1px 2px)`,
          // Brillo del satén: zonas suaves de luz a lo largo (estático, como tela tensa)
          `linear-gradient(${largo}, rgba(255,246,220,0) 0%, rgba(255,246,220,0.22) 22%, rgba(255,246,220,0) 40%, rgba(255,246,220,0.14) 68%, rgba(255,246,220,0) 85%)`,
          // Orillos: solo el canto oscurece, el centro queda plano
          `linear-gradient(${ancho}, #A07A45 0%, #C9A56A 7%, #CFAC72 50%, #C6A166 93%, #94703D 100%)`,
        ].join(', '),
        boxShadow: '0 1px 1.5px rgba(60,32,12,0.35), 0 4px 10px -2px rgba(60,32,12,0.22)',
        ...style,
      }}
    >
      {/* Orillo tejido: línea fina más clara junto a cada canto */}
      <span className={`absolute ${h ? 'inset-x-0 top-[2px] h-px' : 'inset-y-0 left-[2px] w-px'} bg-[#F2DFB4]/45`} />
      <span className={`absolute ${h ? 'inset-x-0 bottom-[2px] h-px' : 'inset-y-0 right-[2px] w-px'} bg-[#F2DFB4]/30`} />
    </div>
  )
}

