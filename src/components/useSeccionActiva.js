import { useEffect, useState } from 'react'

// ids debe ser una constante definida fuera del componente
export default function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(null)

  useEffect(() => {
    const actualizar = () => {
      const linea = window.innerHeight * 0.35
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const actual = alFinal
        ? ids.at(-1)
        : ids.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= linea)
      setActiva(actual ?? null)
    }
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    window.addEventListener('resize', actualizar)
    return () => {
      window.removeEventListener('scroll', actualizar)
      window.removeEventListener('resize', actualizar)
    }
  }, [ids])

  return activa
}
