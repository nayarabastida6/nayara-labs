import { useEffect, useRef, useState } from 'react'
import Seccion from './Seccion'
import { tecnologias } from '../data/tecnologias'

function Grupo({ grupo, items }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisible(true)
        observador.disconnect()
      }
    })
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <div ref={ref} className="grid gap-4 border-t border-texto/15 py-6 md:grid-cols-[14rem_1fr] md:items-center">
      <h3 className="font-display text-xl font-extrabold">{grupo}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map(({ nombre, icono }, i) => (
          <li
            key={nombre}
            style={{ transitionDelay: `${i * 50}ms` }}
            className={`transition-[opacity,translate] duration-500 ${
              visible ? '' : 'motion-safe:translate-y-3 motion-safe:opacity-0'
            }`}
          >
            <div className="group flex items-center gap-2.5 border border-texto/10 bg-superficie px-3.5 py-2 transition-[translate,border-color] duration-200 hover:border-verde/60 motion-safe:hover:-translate-y-0.5">
              {icono ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current transition-colors group-hover:text-verde">
                  <path d={icono.path} />
                </svg>
              ) : (
                <span aria-hidden="true" className="w-5 text-center font-display text-sm font-extrabold transition-colors group-hover:text-verde">
                  {'{ }'}
                </span>
              )}
              <span className="text-sm">{nombre}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Tecnologias() {
  return (
    <Seccion id="tecnologias" titulo="Tecnologías">
      {tecnologias.map((g) => (
        <Grupo key={g.grupo} {...g} />
      ))}
    </Seccion>
  )
}