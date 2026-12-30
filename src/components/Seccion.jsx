import { useEffect, useRef, useState } from 'react'

const tonos = {
  fondo: 'bg-fondo',
  superficie: 'border-y border-azul/25 bg-superficie',
}

export default function Seccion({ id, titulo, tono = 'fondo', children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={tonos[tono]}>
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 py-20 transition-[opacity,translate] duration-700 ease-out md:py-28 ${
          visible ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'
        }`}
      >
        <h2 id={`${id}-titulo`} className="mb-10 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  )
}