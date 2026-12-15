import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { SelloCera, ListonSaten } from '../components/giftcard/SobreElementos'

// Parte delantera exacta de la Gift Card Lumiere con Foil Dorado automático en Logo, Letras, Ornamentos y Corazón
function FrenteTarjetaLumiere() {
  return (
    <div
      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      className="absolute inset-0 w-full h-full rounded-[22px] sm:rounded-[26px] bg-gradient-to-br from-[#F7F1EC] via-[#F3EAE2] to-[#ECE1D8] text-[#4A2C24] shadow-[0_30px_70px_rgba(0,0,0,0.9),0_0_25px_rgba(212,175,90,0.22)] border-[1.5px] border-[#D4B475] overflow-hidden select-none"
    >
      {/* LÍNEA DIVISORIA VERTICAL CENTRAL */}
      <div className="absolute top-[13%] bottom-[13%] left-[44%] w-[1px] bg-gradient-to-b from-transparent via-[#A88238]/55 to-transparent pointer-events-none z-10" />

      {/* RAMA BOTÁNICA SUPERIOR DERECHA (Archivo real: /svg/hojasGiftcard.svg) */}
      <img
        src="/svg/hojasGiftcard.svg"
        alt=""
        aria-hidden="true"
        className="absolute -top-0.5 -right-0.5 w-[44%] h-auto object-contain pointer-events-none z-10"
      />

      {/* CONTENIDO PRINCIPAL DIVIDIDO EN 2 COLUMNAS */}
      <div className="relative z-10 w-full h-full grid grid-cols-12 items-center px-3 sm:px-5">
        {/* ================= MITAD IZQUIERDA: LOGO SVG EN FOIL DORADO AUTOMÁTICO ================= */}
        <div
          className="col-span-5 flex items-center justify-center pr-1"
          style={{
            filter:
              'drop-shadow(0px -0.6px 0px rgba(72, 48, 10, 0.42)) drop-shadow(0px 1px 0px rgba(255, 255, 255, 0.85))',
          }}
        >
          <div
            className="w-full max-w-[165px] aspect-[0.88/1] foil-gold-surface"
            style={{
              WebkitMaskImage: "url('/svg/LogoLumiereSVG2.svg')",
              maskImage: "url('/svg/LogoLumiereSVG2.svg')",
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
            }}
            aria-label="Logo Lumiere Studio"
          />
        </div>

        {/* ================= MITAD DERECHA: GIFT CARD EN FOIL DORADO ESTAMPADO ================= */}
        <div className="col-span-7 flex flex-col items-center justify-center pl-2 pt-7 text-center">
          {/* Bloque tipográfico GIFT + CARD */}
          <div className="flex flex-col items-center leading-none">
            {/* GIFT */}
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                filter:
                  'drop-shadow(0px -0.6px 0px rgba(72, 48, 10, 0.5)) drop-shadow(0px 1px 0px rgba(255, 255, 255, 0.85))',
              }}
              className="text-[14px] sm:text-[17px] tracking-[0.5em] uppercase font-semibold ml-3 -mb-1 sm:-mb-1.5 z-10 foil-gold-text"
            >
              GIFT
            </span>

            {/* CARD */}
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                transform: 'scaleX(1.16) scaleY(0.92)',
                filter:
                  'drop-shadow(0px -0.8px 0px rgba(68, 45, 8, 0.55)) drop-shadow(0px 1.2px 0px rgba(255, 255, 255, 0.9))',
              }}
              className="flex items-baseline justify-center font-bold tracking-[0.03em] leading-[0.88] origin-center foil-gold-text"
            >
              <span className="text-[54px] sm:text-[68px] mr-[1px]">C</span>
              <span className="text-[44px] sm:text-[55px]">ARD</span>
            </h2>
          </div>

          {/* ORNAMENTO CALIGRÁFICO CURVO EN FORMA DE OLA + ESTRELLA CENTRAL ✦ EN ORO */}
          <div
            className="w-full max-w-[235px] flex items-center justify-center my-2"
            style={{
              filter:
                'drop-shadow(0px -0.5px 0px rgba(72, 48, 10, 0.45)) drop-shadow(0px 0.8px 0px rgba(255, 255, 255, 0.8))',
            }}
          >
            <svg viewBox="0 0 360 32" className="w-full h-5 overflow-visible">
              <defs>
                <linearGradient id="lumiereGoldFoil" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C591A" />
                  <stop offset="28%" stopColor="#C99E3E" />
                  <stop offset="50%" stopColor="#F4DC94" />
                  <stop offset="72%" stopColor="#B88B2E" />
                  <stop offset="100%" stopColor="#6E4E14" />
                </linearGradient>
              </defs>
              <path
                d="M 4 25 C 32 4, 72 8, 108 17 C 134 23, 152 21, 166 13 C 151 19, 134 20, 109 14 C 72 5, 32 2, 4 25 Z"
                fill="url(#lumiereGoldFoil)"
              />
              <path
                d="M 180 3 L 182.4 13.2 L 191 15.5 L 182.4 17.8 L 180 28 L 177.6 17.8 L 169 15.5 L 177.6 13.2 Z"
                fill="url(#lumiereGoldFoil)"
              />
              <path
                d="M 356 23 C 328 3, 288 7, 252 16 C 226 22, 208 20, 194 12 C 209 18, 226 19, 251 13 C 288 4, 328 1, 356 23 Z"
                fill="url(#lumiereGoldFoil)"
              />
            </svg>
          </div>

          {/* Lema: BELLEZA QUE ILUMINA en Foil Dorado */}
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              filter:
                'drop-shadow(0px -0.5px 0px rgba(72, 48, 10, 0.45)) drop-shadow(0px 0.8px 0px rgba(255, 255, 255, 0.8))',
            }}
            className="text-[8.5px] sm:text-[10px] tracking-[0.34em] uppercase font-semibold foil-gold-text"
          >
            BELLEZA QUE ILUMINA
          </p>

          {/* Líneas laterales + Corazón en Foil Dorado Estampado */}
          <div className="flex items-center justify-center gap-3 mt-1.5 w-full max-w-[175px]">
            <span className="h-[1px] flex-1 bg-[#A88238]/60" />
            <div
              className="w-8 h-8 shrink-0 foil-gold-surface"
              style={{
                WebkitMaskImage: "url('/svg/corazon%20giftcard.svg')",
                maskImage: "url('/svg/corazon%20giftcard.svg')",
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                filter:
                  'drop-shadow(0px -0.5px 0px rgba(72, 48, 10, 0.45)) drop-shadow(0px 0.8px 0px rgba(255, 255, 255, 0.8))',
              }}
              aria-hidden="true"
            />
            <span className="h-[1px] flex-1 bg-[#A88238]/60" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Formatea fecha YYYY-MM-DD (o ISO) a dd-mm-aaaa
function formatearFechaDDMMAAAA(fechaStr) {
  if (!fechaStr) return 'Válida 3 meses'
  const soloFecha = String(fechaStr).split('T')[0]
  const partes = soloFecha.split('-')
  if (partes.length === 3 && partes[0].length === 4) {
    return `${partes[2]}-${partes[1]}-${partes[0]}`
  }
  return fechaStr
}

// Limpia el prefijo "Pack $70.000:" o "Pack:" y separa los servicios incluidos si es un pack
function parsearExperienciaRegalo(nombreRaw) {
  if (!nombreRaw) return { esPack: false, titulo: '', items: [] }

  const sinPrefijo = nombreRaw
    .replace(/^Pack\s*(\$[0-9\.]+\s*)?:\s*/i, '')
    .trim()

  const esPack = /^Pack\b/i.test(nombreRaw) || sinPrefijo.includes('+')

  if (esPack && sinPrefijo.includes('+')) {
    const items = sinPrefijo
      .split('+')
      .map((item) => item.trim())
      .filter(Boolean)
    return { esPack: true, titulo: sinPrefijo, items }
  }

  return { esPack: false, titulo: sinPrefijo, items: [] }
}

// Cara trasera exacta (sin remitente arriba a la derecha, fecha dd-mm-aaaa y diseño limpio para packs)
function ReversoTarjetaLumiere({ giftCard }) {
  const { esPack, titulo, items } = parsearExperienciaRegalo(giftCard.servicio_nombre)

  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
      }}
      className="absolute inset-0 w-full h-full rounded-[22px] sm:rounded-[26px] bg-[#FAF4EE] text-[#3D1D1C] px-4 py-3 sm:px-8 sm:py-5 shadow-[0_30px_70px_rgba(0,0,0,0.9),0_0_25px_rgba(184,138,114,0.25)] border-[1.5px] border-[#C9A088] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* ONDA DE ACUARELA ESQUINA SUPERIOR IZQUIERDA */}
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-[44%] h-[36%] pointer-events-none z-0"
        aria-hidden="true"
      >
        <path
          d="M 0 0 L 295 0 C 235 48, 175 64, 118 76 C 65 88, 28 122, 0 172 Z"
          fill="#EFE0D3"
          opacity="0.72"
        />
        <path
          d="M 0 155 C 32 104, 88 76, 172 68"
          fill="none"
          stroke="#DFC4B0"
          strokeWidth="2.2"
          opacity="0.85"
        />
        <path
          d="M 0 185 C 40 124, 102 88, 204 64"
          fill="none"
          stroke="#D7B69E"
          strokeWidth="1.6"
          opacity="0.75"
        />
      </svg>

      {/* ONDA DE ACUARELA ESQUINA INFERIOR DERECHA */}
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 right-0 w-[48%] h-[44%] pointer-events-none z-0"
        aria-hidden="true"
      >
        <path
          d="M 320 200 L 18 200 C 82 168, 146 154, 198 118 C 246 84, 282 54, 320 32 Z"
          fill="#EFE0D3"
          opacity="0.76"
        />
        <path
          d="M 320 58 C 272 86, 224 128, 152 162"
          fill="none"
          stroke="#DFC4B0"
          strokeWidth="2.2"
          opacity="0.8"
        />
      </svg>

      {/* RAMA BOTÁNICA SUPERIOR DERECHA (Archivo real: /svg/hojasGiftcard.svg) */}
      <img
        src="/svg/hojasGiftcard.svg"
        alt=""
        aria-hidden="true"
        className="absolute -top-1 -right-1 w-[43%] h-auto object-contain pointer-events-none z-10"
      />

      {/* RAMA BOTÁNICA LATERAL IZQUIERDA (Archivo real: /svg/hoja2.svg) */}
      <img
        src="/svg/hoja2.svg"
        alt=""
        aria-hidden="true"
        className="absolute bottom-[13%] -left-1 w-[21%] sm:w-[22%] h-auto object-contain pointer-events-none z-10"
      />

      {/* ==================== ENCABEZADO: PARA (SIN TEXTO SOBRE LA HOJA DERECHA) ==================== */}
      <div className="relative z-20 flex justify-between items-end border-b border-[#B88A72]/65 pb-1.5 sm:pb-2.5 pt-1 sm:pt-2">
        <div className="text-left min-w-0 max-w-[65%]">
          <span
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            className="text-[7px] sm:text-[9px] uppercase tracking-[0.26em] text-[#7A4A3B] font-semibold block leading-none mb-1"
          >
            PARA
          </span>
          <span
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[13px] sm:text-[19px] text-[#3B2019] font-normal leading-tight block truncate"
          >
            {giftCard.destinatario}
          </span>
        </div>
      </div>

      {/* ==================== CENTRO: ESTRELLA + EXPERIENCIA REGALO + SERVICIO O PACK ==================== */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center my-auto px-5 sm:px-9">
        {/* Líneas laterales + Estrella de 4 puntas cobriza */}
        <div className="flex items-center justify-center gap-3 w-full max-w-[165px] sm:max-w-[220px] mb-1 sm:mb-1.5">
          <span className="h-[1px] flex-1 bg-[#B88A72]/75" />
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0">
            <path
              d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
              fill="#9E6248"
            />
          </svg>
          <span className="h-[1px] flex-1 bg-[#B88A72]/75" />
        </div>

        {/* Subtítulo: EXPERIENCIA REGALO / PACK EXPERIENCIA REGALO */}
        <span
          style={{ fontFamily: "'Montserrat', sans-serif" }}
          className="text-[7px] sm:text-[9.5px] uppercase tracking-[0.3em] text-[#5C3A30] font-medium block leading-none"
        >
          {esPack ? 'PACK EXPERIENCIA REGALO' : 'EXPERIENCIA REGALO'}
        </span>

        {/* Si es Pack con varios servicios, los muestra completos y bien distribuidos */}
        {esPack && items.length > 0 ? (
          <div className="mt-1 sm:mt-1.5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 max-w-[265px] sm:max-w-[380px]">
            {items.map((item, idx) => (
              <span
                key={idx}
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-[12px] sm:text-[17px] text-[#8E5641] font-normal leading-snug inline-flex items-center gap-1.5"
              >
                <span>{item}</span>
                {idx < items.length - 1 && (
                  <span className="text-[#B88A72] text-[9px] sm:text-[11px]">✦</span>
                )}
              </span>
            ))}
          </div>
        ) : (
          <h3
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[19px] sm:text-[29px] text-[#8E5641] font-normal leading-tight mt-0.5 sm:mt-1 line-clamp-1"
          >
            {titulo}
          </h3>
        )}

{/* Mensaje con líneas laterales (adaptable hasta 3 líneas sin cortar) */}
        {giftCard.mensaje && (
          <div className="flex items-center justify-center gap-2 sm:gap-2.5 w-full max-w-[240px] sm:max-w-[340px] mt-1 sm:mt-1.5">
            <span className="h-[1px] w-5 sm:w-8 shrink-0 bg-[#B88A72]/65" />
            <p
              style={{ fontFamily: "'Playfair Display', serif" }}
              className={`italic text-[#3B2019] text-center line-clamp-3 break-words max-w-[180px] sm:max-w-[255px] ${
                giftCard.mensaje.length > 38
                  ? 'text-[9px] sm:text-[11.5px] leading-[1.22]'
                  : 'text-[10px] sm:text-[13.5px] leading-tight'
              }`}
            >
              “{giftCard.mensaje}”
            </p>
            <span className="h-[1px] w-5 sm:w-8 shrink-0 bg-[#B88A72]/65" />
          </div>
        )}
      </div>

      {/* ==================== PIE: CÁPSULA CÓDIGO DE CANJE | VIGENCIA (dd-mm-aaaa) ==================== */}
      <div className="relative z-20 flex items-center justify-between bg-[#FAF4EE]/85 backdrop-blur-[2px] rounded-full px-3.5 sm:px-6 py-1.5 sm:py-2.5 border border-[#C59B82]">
        <div className="text-left">
          <span
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            className="text-[6.5px] sm:text-[8.5px] uppercase tracking-[0.22em] text-[#5C3A30] font-medium block leading-none mb-0.5 sm:mb-1"
          >
            CÓDIGO DE CANJE
          </span>
          <span
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            className="text-[11px] sm:text-[15px] font-semibold tracking-[0.24em] text-[#3B2019] leading-none block"
          >
            {giftCard.codigo}
          </span>
        </div>

        {/* Separador vertical central */}
        <div className="h-5 sm:h-7 w-[1px] bg-[#C59B82]/75 mx-2" />

        <div className="text-right">
          <span
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            className="text-[6.5px] sm:text-[8.5px] uppercase tracking-[0.22em] text-[#5C3A30] font-medium block leading-none mb-0.5 sm:mb-1"
          >
            VIGENCIA
          </span>
          <span
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            className="text-[10.5px] sm:text-[14px] font-normal tracking-[0.06em] text-[#3B2019] leading-none block"
          >
            {formatearFechaDDMMAAAA(giftCard.fecha_vencimiento)}
          </span>
        </div>
      </div>
    </div>
  )
}

// Orden de apertura del sobre; el cierre recorre la lista al revés
const FASES_SOBRE = ['cerrado', 'selloRoto', 'listonesSueltos', 'solapaAbierta', 'tarjetaFuera', 'saliendo']
// Duración (ms) de cada movimiento del sobre
const TIEMPOS_SOBRE = { sello: 820, listones: 950, solapa: 1150, tarjeta: 1200, salida: 600 }

export default function GiftCardReveal() {
  // Etapas: 'codigo' -> 'sobre' -> 'revelada'
  const [etapa, setEtapa] = useState('codigo')
  const [codigoInput, setCodigoInput] = useState('')
  const [giftCard, setGiftCard] = useState(null)
  const [buscando, setBuscando] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Estado del sobre (acumulativo: cada nivel incluye los anteriores).
  // La apertura avanza por FASES_SOBRE y el cierre retrocede por el mismo orden.
  const [faseSobre, setFaseSobre] = useState('cerrado')
  const [direccionSobre, setDireccionSobre] = useState('abrir')
  const timersRef = useRef([])
  // Transición continua sobre -> tarjeta (FLIP): posición de origen y escena de destino
  const tarjetaSobreRef = useRef(null)
  const origenTarjetaRef = useRef(null)
  const escenaTarjetaRef = useRef(null)
  const [entradaDesdeSobre, setEntradaDesdeSobre] = useState(false)

  useLayoutEffect(() => {
    if (etapa !== 'revelada') return
    const origen = origenTarjetaRef.current
    const escena = escenaTarjetaRef.current
    origenTarjetaRef.current = null
    if (!origen || !escena) return
    const destino = escena.getBoundingClientRect()
    const escala = origen.width / destino.width
    const dx = origen.left - destino.left
    const dy = origen.top - destino.top
    const anim = escena.animate(
      [
        { transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scale(${escala})` },
        { transformOrigin: 'top left', transform: 'translate(0, 0) scale(1)' },
      ],
      { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.25, 1)' }
    )
    return () => anim.cancel()
  }, [etapa])
  const [guardandoTarjeta, setGuardandoTarjeta] = useState(false)

  // Estado para la rotación 180° y copiado
  const [rotada, setRotada] = useState(false)
  const [copiado, setCopiado] = useState(false)

  const canvasRef = useRef(null)

  // Partículas ambientales doradas en Canvas (95 partículas con brillo reforzado y opacity-75)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.4 + 0.8,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: -Math.random() * 0.45 - 0.12,
      alpha: Math.random() * 0.75 + 0.25,
      pulse: Math.random() * 0.03 + 0.01,
    }))

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.y += p.speedY
        p.x += p.speedX
        p.alpha += Math.sin(Date.now() * 0.002) * p.pulse

        if (p.y < 0) {
          p.y = canvas.height + 5
          p.x = Math.random() * canvas.width
        }
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0

        const currentAlpha = Math.max(0.18, Math.min(1, p.alpha))

        // Halo exterior suave
        ctx.fillStyle = `rgba(245, 215, 145, ${currentAlpha * 0.25})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2)
        ctx.fill()

        // Núcleo brillante dorado
        ctx.fillStyle = `rgba(250, 224, 160, ${currentAlpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })
      animationFrameId = requestAnimationFrame(render)
    }
    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  // Validar código contra Supabase
  async function handleValidarCodigo(e) {
    e.preventDefault()
    const codigoLimpio = codigoInput.trim().toUpperCase()
    if (!codigoLimpio) return

    setBuscando(true)
    setErrorMsg('')

    const { data, error } = await supabase
      .from('gift_cards')
      .select('*')
      .ilike('codigo', codigoLimpio)
      .maybeSingle()

    if (error || !data) {
      setErrorMsg('No encontramos una Gift Card con ese código. Verifica los caracteres e inténtalo nuevamente.')
      setBuscando(false)
      return
    }

    if (data.estado === 'canjeada') {
      setErrorMsg('Esta Gift Card ya fue canjeada anteriormente en Lumiere Studio.')
      setBuscando(false)
      return
    }

    if (data.estado === 'expirada') {
      setErrorMsg('Esta Gift Card ha superado su fecha de vigencia.')
      setBuscando(false)
      return
    }

    setGiftCard(data)
    setBuscando(false)
    setFaseSobre('cerrado')
    setEtapa('sobre')
  }

  // Limpia temporizadores pendientes al desmontar
  useEffect(() => () => timersRef.current.forEach(clearTimeout), [])

  // Encadena pasos con retrasos acumulados: [[accion, msDesdeElPasoAnterior], ...]
  function programarPasos(pasos) {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    let t = 0
    pasos.forEach(([accion, ms]) => {
      t += ms
      timersRef.current.push(setTimeout(accion, t))
    })
  }

  // APERTURA: se quiebra el sello -> se deslizan los listones -> la solapa gira en 3D
  // -> la tarjeta sale del bolsillo -> el sobre se retira y la tarjeta toma el escenario
  function handleDesatarSobre() {
    if (faseSobre !== 'cerrado') return
    setDireccionSobre('abrir')
    setFaseSobre('selloRoto')
    programarPasos([
      [() => setFaseSobre('listonesSueltos'), TIEMPOS_SOBRE.sello],
      [() => setFaseSobre('solapaAbierta'), TIEMPOS_SOBRE.listones],
      [() => setFaseSobre('tarjetaFuera'), TIEMPOS_SOBRE.solapa],
      [() => setFaseSobre('saliendo'), TIEMPOS_SOBRE.tarjeta + 250],
      [
        () => {
          // Guarda dónde está la tarjeta dentro del sobre para continuar el movimiento desde ahí
          origenTarjetaRef.current = tarjetaSobreRef.current?.getBoundingClientRect() ?? null
          setEntradaDesdeSobre(Boolean(origenTarjetaRef.current))
          setRotada(false)
          setGuardandoTarjeta(false)
          setEtapa('revelada')
          setFaseSobre('cerrado')
        },
        TIEMPOS_SOBRE.salida,
      ],
    ])
  }

  // CIERRE EN REVERSA: la tarjeta se guarda -> reaparece el sobre con la tarjeta asomada
  // -> la tarjeta entra -> la solapa se cierra -> vuelven los listones -> vuelve el sello
  function handleCerrarSobreReversa() {
    if (guardandoTarjeta) return
    setGuardandoTarjeta(true)
    setDireccionSobre('cerrar')
    programarPasos([
      [
        () => {
          setRotada(false)
          setFaseSobre('saliendo')
          setEtapa('sobre')
          setGuardandoTarjeta(false)
          requestAnimationFrame(() =>
            requestAnimationFrame(() => setFaseSobre('tarjetaFuera'))
          )
        },
        550,
      ],
      [() => setFaseSobre('solapaAbierta'), TIEMPOS_SOBRE.salida + 150],
      [() => setFaseSobre('listonesSueltos'), TIEMPOS_SOBRE.tarjeta],
      [() => setFaseSobre('selloRoto'), TIEMPOS_SOBRE.solapa],
      [() => setFaseSobre('cerrado'), TIEMPOS_SOBRE.listones],
    ])
  }

  function handleCopiarCodigo() {
    if (!giftCard?.codigo) return
    navigator.clipboard.writeText(giftCard.codigo)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2200)
  }

  // Estados derivados para controlar visualmente el sobre en apertura y reversa
  const nivelSobre = FASES_SOBRE.indexOf(faseSobre)
  const listonesFuera = nivelSobre >= 2
  const solapaAbierta = nivelSobre >= 3
  const tarjetaFuera = nivelSobre >= 4
  const sobreSaliendo = nivelSobre >= 5
  const ocultandoTextosSobre = nivelSobre >= 1  // 'entero' | 'quebrando' (al abrir) | 'estampando' (al terminar de cerrar) | 'oculto'
  const estadoSello =
    faseSobre === 'cerrado'
      ? direccionSobre === 'cerrar'
        ? 'estampando'
        : 'entero'
      : direccionSobre === 'abrir' && faseSobre === 'selloRoto'
      ? 'quebrando'
      : 'oculto'

  const curvaSuave = 'cubic-bezier(0.65, 0, 0.35, 1)'
  // Grano de papel generado con ruido SVG (sin imágenes externas)
  const texturaPapel = {
    backgroundImage:
      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.32  0 0 0 0.5 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
  }
  const fondoForro = {
    backgroundImage:
      'repeating-linear-gradient(45deg, rgba(230,199,134,0.09) 0 1px, transparent 1px 9px), repeating-linear-gradient(-45deg, rgba(230,199,134,0.09) 0 1px, transparent 1px 9px), linear-gradient(to bottom, #5C2026, #2E1013)',
  }

  return (
    <div className="min-h-screen sm:min-h-[100dvh] bg-[#140D0C] text-[#FAF6F2] flex flex-col items-center justify-start sm:justify-center pt-14 pb-8 px-4 sm:p-8 relative overflow-x-hidden font-sans select-none">
      {/* Animaciones personalizadas de revelación, guardado y Foil Dorado Estampado sin costura */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');

        @keyframes foilMetallicSweep {
          0%, 15% {
            background-position: 100% 50%;
          }
          60%, 100% {
            background-position: 0% 50%;
          }
        }

        .foil-gold-surface {
          background-image: linear-gradient(
            115deg,
            #8C6720 0%,
            #9E7627 25%,
            #C4993E 38%,
            #E9CE7D 46%,
            #FFF7D6 50%,
            #E9CE7D 54%,
            #C4993E 62%,
            #9E7627 75%,
            #8C6720 100%
          );
          background-size: 320% 100%;
          animation: foilMetallicSweep 5.2s ease-in-out infinite;
        }

        .foil-gold-text {
          background-image: linear-gradient(
            115deg,
            #8C6720 0%,
            #9E7627 25%,
            #C4993E 38%,
            #E9CE7D 46%,
            #FFF7D6 50%,
            #E9CE7D 54%,
            #C4993E 62%,
            #9E7627 75%,
            #8C6720 100%
          );
          background-size: 320% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: foilMetallicSweep 5.2s ease-in-out infinite;
        }

        @keyframes revelarTarjeta3D {
          0% {
            opacity: 0;
            transform: translateY(75px) scale(0.84) rotateX(28deg) rotateY(-14deg);
          }
          55% {
            opacity: 1;
            transform: translateY(-10px) scale(1.03) rotateX(-5deg) rotateY(5deg);
          }
          80% {
            transform: translateY(3px) scale(0.995) rotateX(2deg) rotateY(-2deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1) rotateX(0deg) rotateY(0deg);
          }
        }

        @keyframes guardarTarjeta3D {
          0% {
            opacity: 1;
            transform: translateY(0px) scale(1) rotateX(0deg);
          }
          100% {
            opacity: 0;
            transform: translateY(80px) scale(0.84) rotateX(24deg);
          }
        }

        @keyframes fadeUpControls {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0px);
          }
        }

        .animate-revelar-tarjeta {
          animation: revelarTarjeta3D 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .animate-guardar-tarjeta {
          animation: guardarTarjeta3D 0.55s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .animate-controles-entrada {
          opacity: 0;
          animation: fadeUpControls 0.65s ease-out 0.35s forwards;
        }

        /* ---------- SELLO DE CERA ---------- */
        /* El dedo presiona el sello antes de que ceda */
        @keyframes presionarSello {
          0% { transform: scale(1); }
          22% { transform: scale(0.9); }
          40% { transform: scale(0.97); }
          100% { transform: scale(1); }
        }
        .animate-presionar-sello {
          animation: presionarSello 0.82s cubic-bezier(0.3, 0, 0.2, 1) forwards;
        }

        /* La cera se parte en dos mitades que caen girando */
        @keyframes mitadIzq {
          0%, 30% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          42% { transform: translate(-3px, 1px) rotate(-5deg); opacity: 1; }
          75% { opacity: 1; }
          100% { transform: translate(-46px, 78px) rotate(-48deg); opacity: 0; }
        }
        @keyframes mitadDer {
          0%, 30% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          42% { transform: translate(3px, 0) rotate(6deg); opacity: 1; }
          75% { opacity: 1; }
          100% { transform: translate(40px, 86px) rotate(55deg); opacity: 0; }
        }
        .animate-mitad-izq {
          transform-origin: 40% 60%;
          animation: mitadIzq 0.82s cubic-bezier(0.5, 0, 0.75, 0.4) forwards;
        }
        .animate-mitad-der {
          transform-origin: 60% 60%;
          animation: mitadDer 0.82s cubic-bezier(0.5, 0, 0.75, 0.4) forwards;
        }

        @keyframes grieta {
          0%, 14% { opacity: 0; stroke-dasharray: 0 200; }
          32% { opacity: 1; stroke-dasharray: 200 0; }
          50%, 100% { opacity: 0; stroke-dasharray: 200 0; }
        }
        .animate-grieta { animation: grieta 0.82s ease-out forwards; }

        @keyframes esquirla {
          0% { transform: translate(-50%, -50%); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy) + 40px)) rotate(160deg); opacity: 0; }
        }
        .animate-esquirla {
          opacity: 0;
          animation: esquirla 0.6s cubic-bezier(0.2, 0.6, 0.4, 1) forwards;
        }

        /* Al cerrar: el sello se estampa de nuevo sobre el lazo */
        @keyframes estamparSello {
          0% { transform: translateY(-30px) scale(1.55); opacity: 0; }
          55% { transform: translateY(0) scale(0.92); opacity: 1; }
          75% { transform: scale(1.03); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-estampar-sello {
          animation: estamparSello 0.6s cubic-bezier(0.3, 0, 0.2, 1) both;
        }

        /* Al final de la apertura el sobre cae y se desvanece; la tarjeta se queda en su sitio */
        .capa-sobre {
          transition: opacity var(--sobre-salida, 600ms) ease, translate var(--sobre-salida, 600ms) ease-in;
        }
        .sobre-saliendo .capa-sobre {
          opacity: 0 !important;
          translate: 0 48px;
        }

        @media (prefers-reduced-motion: reduce) {
          .sobre-anim,
          .sobre-anim * {
            transition-duration: 1ms !important;
            transition-delay: 0ms !important;
            animation-duration: 1ms !important;
          }
        }
      `}</style>

      {/* Resplandor ambiental central */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_35%,rgba(184,138,114,0.18)_0%,rgba(29,18,17,0.85)_55%,rgba(16,10,9,1)_95%)] z-0" />

      {/* Canvas de polvo dorado flotante (opacity-75) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[1] opacity-75"
      />

      {/* CONTENEDOR PRINCIPAL */}
      <div className="w-full max-w-[460px] md:max-w-[520px] relative z-10 flex flex-col items-center">
        {/* CINTA SUPERIOR DE MARCA */}
        <div className="w-full flex items-center justify-between mb-7 sm:mb-6 px-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E6C786] shadow-[0_0_8px_rgba(230,199,134,0.9)]" />
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#D0C5B5]">
              Lumiere Studio
            </span>
          </div>
          {giftCard && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2A1B1A]/90 border border-[#B88A72]/40 backdrop-blur-md">
              <span className="text-[#E6C786] text-[10px]">✦</span>
              <span className="text-[9px] text-[#E6C786] uppercase tracking-widest font-semibold">
                Autenticado
              </span>
            </div>
          )}
        </div>

        {/* ===================================================================== */}
        {/* ETAPA 1: INGRESO DE CÓDIGO SECRETO (EL CANDADO DEL SOBRE)             */}
        {/* ===================================================================== */}
        {etapa === 'codigo' && (
          <div className="w-full mt-2 sm:mt-0 bg-[#FAF6F2] text-[#3D1D1C] rounded-[28px] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.85)] border border-[#B88A72]/60 relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-3 rounded-[20px] border border-[#B88A72]/35 pointer-events-none" />

            <div className="text-center space-y-2 mb-6 sm:mb-7 relative z-10">
              <h1 className="font-serif text-3xl sm:text-4xl tracking-wide text-[#3D1D1C]">
                GIFT <span className="italic font-normal text-[#8C5E48]">CARD</span>
              </h1>
              <div className="flex items-center justify-center gap-3 pt-1">
                <span className="h-[1px] w-12 bg-[#B88A72]/50" />
                <span className="text-[#8C5E48] text-xs">✦</span>
                <span className="h-[1px] w-12 bg-[#B88A72]/50" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#7A6260] pt-1">
                Belleza que ilumina
              </p>
            </div>

            <form onSubmit={handleValidarCodigo} className="space-y-4 sm:space-y-5 relative z-10">
              <div className="text-center space-y-2">
                <label className="text-xs text-[#7A6260] block">
                  Ingresa el código secreto impreso en tu tarjeta para desbloquear tu sobre
                </label>
                <input
                  type="text"
                  placeholder="EJ. LUM-8492"
                  value={codigoInput}
                  onChange={(e) => setCodigoInput(e.target.value.toUpperCase())}
                  className="w-full text-center font-mono text-xl sm:text-2xl tracking-[0.25em] uppercase bg-white border border-[#B88A72]/60 rounded-2xl py-3.5 px-4 text-[#3D1D1C] placeholder:text-[#7A6260]/35 focus:outline-none focus:border-[#3D1D1C] shadow-inner"
                  required
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3 text-center">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={buscando}
                className="w-full bg-[#3D1D1C] text-[#FAF6F2] text-xs uppercase tracking-[0.22em] py-4 rounded-2xl hover:bg-[#592b2a] transition-all shadow-lg disabled:opacity-50"
              >
                {buscando ? 'Verificando código...' : 'Continuar al sobre'}
              </button>
            </form>

            <div className="flex items-center justify-center gap-3 mt-6 sm:mt-7 relative z-10">
              <span className="h-[1px] w-10 bg-[#3D1D1C]/25" />
              <span className="text-[#3D1D1C] text-base">♡</span>
              <span className="h-[1px] w-10 bg-[#3D1D1C]/25" />
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* ETAPA 2: SOBRE BLANCO HUESO CON LISTONES BORDÓ Y SELLO DE LACRE       */}
        {/* ===================================================================== */}
        {etapa === 'sobre' && giftCard && (
          <div
            className="sobre-anim w-full pt-2 sm:pt-0 flex flex-col items-center space-y-5 sm:space-y-6"
            style={{ '--sobre-salida': `${TIEMPOS_SOBRE.salida}ms` }}
          >
            {/* TÍTULO DEL SOBRE: oculto mientras el sobre está en movimiento */}
            <div
              className={`text-center space-y-1 transition-all duration-500 ${
                ocultandoTextosSobre
                  ? 'opacity-0 -translate-y-2 pointer-events-none'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              <h2 className="font-serif text-3xl text-[#FAF6F2] italic">
                Un Obsequio Reservado
              </h2>
              <p className="text-xs text-[#D0C5B5]/80 max-w-[290px] mx-auto">
                Para <strong className="text-[#FAF6F2]">{giftCard.destinatario}</strong> — Tienes una experiencia esperando ser descubierta
              </p>
            </div>

            {/* ESCENARIO DEL SOBRE: baja un poco al abrirse para dejar sitio a la solapa y la tarjeta */}
            <div
              className={`relative w-full aspect-[1.52/1] [perspective:900px] [perspective-origin:50%_-30%] ${
                sobreSaliendo ? 'sobre-saliendo' : ''
              }`}
              style={{
                transform: solapaAbierta ? 'translateY(17%)' : 'translateY(0)',
                transition: `transform ${TIEMPOS_SOBRE.solapa}ms ${curvaSuave}`,
              }}
            >
              {/* Sombra de contacto sobre la mesa */}
              <div className="capa-sobre absolute -bottom-6 inset-x-6 h-12 rounded-[50%] bg-black/75 blur-2xl pointer-events-none" />

              {/* 1. INTERIOR DEL SOBRE: forro bordó en penumbra */}
              <div
                className="capa-sobre absolute inset-0 rounded-2xl border border-[#2A0C10] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.9)] z-0 overflow-hidden"
                style={fondoForro}
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.15)_45%,rgba(0,0,0,0.5)_100%)]" />
              </div>

              {/* 2. TARJETA DENTRO DEL SOBRE: sube y asoma por la boca del sobre */}
              {/*    Es la MISMA cara frontal que se muestra después, a escala, para que la transición sea continua */}
              <div
                className="absolute inset-x-[6%] top-[4%] aspect-[1.586/1] z-[2]"
                style={{
                  transform: tarjetaFuera ? 'translateY(-62%)' : 'translateY(0)',
                  transition: `transform ${TIEMPOS_SOBRE.tarjeta}ms cubic-bezier(0.33, 0, 0.15, 1)`,
                }}
              >
                <div
                  ref={tarjetaSobreRef}
                  className="absolute top-0 left-0 w-[113.636%] h-[113.636%] origin-top-left scale-[0.88]"
                >
                  <FrenteTarjetaLumiere />
                  {/* Sombra que proyecta el bolsillo sobre la tarjeta mientras está dentro */}
                  <div
                    className="absolute inset-0 rounded-[22px] sm:rounded-[26px] bg-[linear-gradient(to_bottom,rgba(40,10,10,0.0)_20%,rgba(40,10,10,0.5)_100%)] transition-opacity pointer-events-none"
                    style={{ opacity: tarjetaFuera ? 0 : 1, transitionDuration: `${TIEMPOS_SOBRE.tarjeta}ms` }}
                  />
                </div>
              </div>

              {/* 3. BOLSILLO FRONTAL (solapas laterales e inferior plegadas) */}
              <div
                className="capa-sobre absolute inset-0 z-[3] pointer-events-none"
                style={{ filter: 'drop-shadow(0 -3px 4px rgba(40,12,10,0.35))' }}
              >
                <div className="absolute inset-0 rounded-2xl overflow-hidden [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)] bg-gradient-to-br from-[#FBF7F2] via-[#F2E9DF] to-[#E3D5C6]">
                  {/* Textura de papel */}
                  <div className="absolute inset-0 opacity-[0.35] mix-blend-multiply" style={texturaPapel} />
                  {/* Solapas laterales: todas convergen en el mismo punto central del sobre */}
                  <div className="absolute inset-0 [clip-path:polygon(0_0,50%_56%,0_100%)] bg-gradient-to-r from-[#F7F1EA] to-[#E9DED2]" />
                  <div className="absolute inset-0 [clip-path:polygon(100%_0,50%_56%,100%_100%)] bg-gradient-to-l from-[#E4D7C9] to-[#DDCFBF]" />
                  {/* Sombras de pliegue */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 0 L50 56 L0 100" fill="none" stroke="#7A5A48" strokeOpacity="0.28" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                    <path d="M100 0 L50 56 L100 100" fill="none" stroke="#7A5A48" strokeOpacity="0.28" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="absolute inset-0 bg-[linear-gradient(155deg,rgba(255,255,255,0.5)_0%,transparent_40%,rgba(61,29,28,0.08)_100%)]" />
                </div>
              </div>

              {/* 4. SOLAPA SUPERIOR 3D: gira sobre su bisagra hacia atrás y deja ver el forro */}
              <div
                className="capa-sobre absolute top-0 inset-x-0 h-[58%] origin-top pointer-events-none"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: solapaAbierta ? 'rotateX(-180deg)' : 'rotateX(0deg)',
                  zIndex: solapaAbierta ? 1 : 4,
                  // El z-index cambia justo a mitad del giro (cuando la solapa está de canto)
                  transition: `transform ${TIEMPOS_SOBRE.solapa}ms ${curvaSuave}, z-index 0s linear ${TIEMPOS_SOBRE.solapa / 2}ms, opacity ${TIEMPOS_SOBRE.salida}ms ease, translate ${TIEMPOS_SOBRE.salida}ms ease-in`,
                }}
              >
                {/* Cara exterior (papel hueso) */}
                <div
                  className="absolute inset-0"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    filter: 'drop-shadow(0 5px 5px rgba(61,29,28,0.28))',
                  }}
                >
                  <div className="relative w-full h-full rounded-t-2xl [clip-path:polygon(0_0,100%_0,50%_100%)] bg-gradient-to-b from-[#FBF7F2] via-[#EFE6DB] to-[#E2D5C7] overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.35] mix-blend-multiply" style={texturaPapel} />
                    {/* Se oscurece al levantarse (pierde la luz cenital) */}
                    <div
                      className="absolute inset-0 bg-[#2A1410] transition-opacity"
                      style={{ opacity: solapaAbierta ? 0.55 : 0, transitionDuration: `${TIEMPOS_SOBRE.solapa / 2}ms` }}
                    />
                  </div>
                </div>
                {/* Cara interior (forro bordó con trama dorada) */}
                <div
                  className="absolute inset-0"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                  }}
                >
                  <div className="relative w-full h-full rounded-b-2xl [clip-path:polygon(0_100%,100%_100%,50%_0)] overflow-hidden" style={fondoForro}>
                    <div
                      className="absolute inset-0 bg-black transition-opacity"
                      style={{ opacity: solapaAbierta ? 0 : 0.6, transitionDuration: `${TIEMPOS_SOBRE.solapa}ms` }}
                    />
                  </div>
                </div>
              </div>

              {/* 5. LISTONES DE SATÉN: se deslizan fuera del sobre, como si los tiraran por los bordes */}
              <div className="absolute inset-0 z-[5] rounded-2xl overflow-hidden pointer-events-none">
                {[
                  { lado: 'izq', o: 'h', clase: 'left-0 top-1/2 h-6 w-[50.5%] -translate-y-1/2', fuera: 'translateX(-102%)' },
                  { lado: 'der', o: 'h', clase: 'right-0 top-1/2 h-6 w-[50.5%] -translate-y-1/2', fuera: 'translateX(102%)' },
                  { lado: 'sup', o: 'v', clase: 'top-0 left-1/2 w-6 h-[50.5%] -translate-x-1/2', fuera: 'translateY(-102%)' },
                  { lado: 'inf', o: 'v', clase: 'bottom-0 left-1/2 w-6 h-[50.5%] -translate-x-1/2', fuera: 'translateY(102%)' },
                ].map(({ lado, o, clase, fuera }) => (
                  <div key={lado} className={`absolute ${clase}`}>
                    <ListonSaten
                      orientacion={o}
                      className="inset-0"
                      style={{
                        transform: listonesFuera ? fuera : 'none',
                        transition: `transform 720ms cubic-bezier(0.6, 0, 0.35, 1) ${listonesFuera ? 120 : 0}ms`,
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Rótulos impresos sobre el papel */}
              <div
                className="capa-sobre absolute inset-0 z-[4] p-5 flex flex-col justify-between pointer-events-none transition-opacity duration-500"
                style={{ opacity: solapaAbierta ? 0 : 1 }}
              >
                <div className="flex flex-col">
                  <span className="text-[9px] tracking-[0.22em] text-[#5C2026] uppercase font-bold">
                    Lumiere Studio
                  </span>
                  <span className="text-[10px] text-[#7A6260]">Edición Exclusiva</span>
                </div>
                <span className="self-end font-serif italic text-sm text-[#4A1B20] font-medium">
                  De: {giftCard.remitente}
                </span>
              </div>

              {/* 6. SELLO DE CERA */}
              <div className="absolute inset-0 z-[6] flex items-center justify-center pointer-events-none">
                <div className="relative">
                  <SelloCera estado={estadoSello} onClick={handleDesatarSobre} />
                </div>
              </div>
            </div>

            {/* Botón Principal Dorado: aparece solo cuando termina la animación de cierre */}
            <div
              className={`w-full space-y-2 text-center pt-1 transition-all duration-500 ${
                ocultandoTextosSobre
                  ? 'opacity-0 translate-y-2 pointer-events-none'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              <button
                type="button"
                onClick={handleDesatarSobre}
                disabled={faseSobre !== 'cerrado'}
                className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#F3DCAB] via-[#E2C083] to-[#C69B63] py-4 px-6 text-[#2D1A19] shadow-[0_12px_32px_rgba(230,199,134,0.28)] active:scale-[0.98] transition-all disabled:opacity-75 cursor-pointer"
              >
                <span className="relative z-10 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                  <span>✦</span> Tocar para desatar y revelar
                </span>
              </button>
              <p className="text-[10px] text-[#D0C5B5]/60 uppercase tracking-wider">
                Presiona el sello de cera o el botón para abrir tu tarjeta
              </p>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* ETAPA 3: TARJETA FÍSICA RECREADA CON ANIMACIÓN DE EMERGENCIA + 180°   */}
        {/* ===================================================================== */}
        {etapa === 'revelada' && giftCard && (
          <div className="w-full pt-2 sm:pt-0 space-y-4 sm:space-y-5">
            <div
              className={`text-center space-y-0.5 transition-opacity duration-300 ${
                guardandoTarjeta ? 'opacity-0' : 'animate-controles-entrada'
              }`}
            >
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#E6C786] block">
                {rotada ? 'Detalles de tu Experiencia' : 'Tu Gift Card Oficial'}
              </span>
              <p className="text-xs text-[#D0C5B5]/80">
                {rotada
                  ? 'Presenta este código al agendar o asistir a tu cita'
                  : 'Gira la tarjeta para descubrir el tratamiento incluido'}
              </p>
            </div>

            {/* ESCENARIO 3D CON ANIMACIÓN DE EMERGENCIA Y GUARDADO EN REVERSA */}
            <div
              ref={escenaTarjetaRef}
              className={`relative w-full [perspective:1500px] ${
                guardandoTarjeta
                  ? 'animate-guardar-tarjeta'
                  : entradaDesdeSobre
                  ? ''
                  : 'animate-revelar-tarjeta'
              }`}
            >
              {/* Halo dorado detrás de la tarjeta */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-[#D4B475]/25 via-[#E6C786]/15 to-transparent rounded-3xl blur-2xl pointer-events-none" />

              {/* CONTENEDOR ROTABLE 180° */}
              <div
                onClick={() => setRotada((prev) => !prev)}
                style={{
                  transform: rotada ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-full aspect-[1.586/1] transition-transform duration-700 ease-out cursor-pointer"
              >
                {/* ==================== CARA FRONTAL (FOIL DORADO AUTOMÁTICO) ==================== */}
                <FrenteTarjetaLumiere />

                {/* ==================== CARA TRASERA (DISEÑO BOTÁNICO + PACKS SIN PRECIO) ==================== */}
                <ReversoTarjetaLumiere giftCard={giftCard} />
              </div>
            </div>

            {/* CONTROLES INTERACTIVOS BAJO LA TARJETA (ROTAR 180° Y COPIAR CÓDIGO) */}
            <div
              className={`grid grid-cols-2 gap-2.5 transition-opacity duration-300 ${
                guardandoTarjeta ? 'opacity-0' : 'animate-controles-entrada'
              }`}
            >
              <button
                type="button"
                onClick={() => setRotada((prev) => !prev)}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#261716] hover:bg-[#34201F] border border-[#B88A72]/50 text-[#FAF6F2] transition-all active:scale-95 cursor-pointer shadow-md"
              >
                <span
                  className={`text-[#E6C786] text-base transition-transform duration-500 ${
                    rotada ? 'rotate-180' : ''
                  }`}
                >
                  ↻
                </span>
                <span className="text-[11px] uppercase tracking-wider font-semibold">
                  Rotar Tarjeta
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopiarCodigo}
                className="flex items-center justify-center py-3 px-4 rounded-2xl bg-[#261716] hover:bg-[#34201F] border border-[#B88A72]/50 text-[#FAF6F2] transition-all active:scale-95 cursor-pointer shadow-md"
              >
                <span className="text-[11px] uppercase tracking-wider font-semibold">
                  {copiado ? 'Código Copiado' : 'Copiar Código'}
                </span>
              </button>
            </div>

            {/* BOTÓN PRINCIPAL PARA AGENDAR */}
            <div
              className={`space-y-2.5 pt-1 transition-opacity duration-300 ${
                guardandoTarjeta ? 'opacity-0' : 'animate-controles-entrada'
              }`}
            >
              <Link
                to="/agenda"
                className="block w-full text-center bg-gradient-to-r from-[#F3DCAB] via-[#E2C083] to-[#C69B63] text-[#2D1A19] font-bold text-xs uppercase tracking-[0.2em] py-4 rounded-full shadow-lg hover:brightness-105 transition-all"
              >
                Agendar mi cita ahora
              </Link>
              <button
                type="button"
                onClick={handleCerrarSobreReversa}
                disabled={guardandoTarjeta}
                className="w-full text-center py-2 text-[11px] text-[#D0C5B5]/70 hover:text-[#FAF6F2] uppercase tracking-widest transition-colors cursor-pointer"
              >
                ↺ Volver a cerrar el sobre
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Enlace discreto para volver a la web: oculto durante el cierre del sobre */}
      <Link
        to="/"
        className={`mt-6 sm:mt-8 text-[10px] text-[#FAF6F2]/50 hover:text-[#FAF6F2] tracking-[0.25em] uppercase transition-all duration-300 z-10 ${
          guardandoTarjeta || (etapa === 'sobre' && ocultandoTextosSobre)
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100'
        }`}
      >
        ← Volver a Lumiere Studio
      </Link>
    </div>
  )
}