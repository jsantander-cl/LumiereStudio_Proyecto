import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, animate } from 'motion/react'

// Curva suave y elegante, sin rebote, usada en todas las entradas del sitio
const EASE = [0.22, 1, 0.36, 1]

const variantes = {
  arriba: { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } },
  izquierda: { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0 } },
  derecha: { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0 } },
  escala: { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1 } },
  fundido: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
}

/**
 * Aparece suavemente cuando entra en pantalla (una sola vez).
 * <Reveal desde="arriba" retraso={0.1}>...</Reveal>
 */
export function Reveal({ children, desde = 'arriba', retraso = 0, duracion = 0.8, as = 'div', className, ...resto }) {
  const reducir = useReducedMotion()
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={reducir ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -60px 0px' }}
      variants={variantes[desde]}
      transition={{ duration: duracion, ease: EASE, delay: retraso }}
      {...resto}
    >
      {children}
    </Comp>
  )
}

/**
 * Contenedor que hace aparecer a sus <RevealItem> uno tras otro.
 */
export function RevealGroup({ children, escalonado = 0.12, retraso = 0, as = 'div', className, ...resto }) {
  const reducir = useReducedMotion()
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={reducir ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -60px 0px' }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: escalonado, delayChildren: retraso } } }}
      {...resto}
    >
      {children}
    </Comp>
  )
}

export function RevealItem({ children, desde = 'arriba', duracion = 0.75, as = 'div', className, ...resto }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp className={className} variants={variantes[desde]} transition={{ duration: duracion, ease: EASE }} {...resto}>
      {children}
    </Comp>
  )
}

/**
 * Número que cuenta desde 0 hasta su valor al entrar en pantalla. Conserva sufijos como "+".
 */
export function Contador({ valor, duracion = 1.8, className }) {
  const ref = useRef(null)
  const visto = useInView(ref, { once: true, amount: 0.6 })
  const reducir = useReducedMotion()
  const objetivo = parseInt(valor, 10) || 0
  const sufijo = String(valor).replace(/^\d+/, '')
  const [actual, setActual] = useState(reducir ? objetivo : 0)

  useEffect(() => {
    if (!visto || reducir) return
    const control = animate(0, objetivo, {
      duration: duracion,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setActual(Math.round(v)),
    })
    return () => control.stop()
  }, [visto, reducir, objetivo, duracion])

  return (
    <span ref={ref} className={className}>
      {actual}
      {sufijo}
    </span>
  )
}
