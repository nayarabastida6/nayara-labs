import { useState } from 'react'
import Seccion from './Seccion'
import { contacto } from '../data/contacto'

const canales = [
  { nombre: 'Email', detalle: 'Escríbeme cuando quieras', href: `mailto:${contacto.email}` },
  { nombre: 'GitHub', detalle: 'Mi código y mis proyectos', href: contacto.github },
  { nombre: 'LinkedIn', detalle: 'Conectemos', href: contacto.linkedin },
]

export default function Contacto() {
  const [aviso, setAviso] = useState('Copiar mi email')

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(contacto.email)
      setAviso('Email copiado')
    } catch {
      setAviso(contacto.email)
    }
  }

  return (
    <Seccion id="contacto" titulo="¿Hablamos?">
      <p className="mb-10 text-lg text-texto/75">
        Si tu equipo acoge alumnado de DAW en prácticas de FCT, me encantaría conocerlo.
      </p>

      <ul className="border-b border-texto/15">
        {canales.map(({ nombre, detalle, href }) => (
          <li key={nombre} className="border-t border-texto/15">
            <a
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className="group flex items-center justify-between gap-4 px-2 py-6 transition-colors hover:bg-azul md:px-6 md:py-8"
            >
              <span>
                <span className="block font-display text-4xl font-bold md:text-6xl">{nombre}</span>
                <span className="mt-1 block text-texto/70 group-hover:text-texto">{detalle}</span>
              </span>
              <span aria-hidden="true" className="text-4xl text-verde transition-[translate] duration-300 motion-safe:group-hover:translate-x-2 md:text-6xl">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>

      <button type="button" onClick={copiar} className="btn btn-secundario mt-8 break-all text-sm">
        <span aria-live="polite">{aviso}</span>
      </button>
    </Seccion>
  )
}