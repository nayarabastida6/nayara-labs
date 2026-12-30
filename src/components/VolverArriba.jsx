import { useEffect, useState } from 'react'

export default function VolverArriba() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const actualizar = () => setVisible(window.scrollY > 600)
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    return () => window.removeEventListener('scroll', actualizar)
  }, [])

  return (
    <a
      href="#inicio"
      aria-label="Volver arriba"
      className={`fixed bottom-5 right-5 z-20 grid size-11 place-items-center border border-cian/60 bg-superficie text-xl transition-[opacity,visibility,border-color] hover:border-verde ${
        visible ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <span aria-hidden="true">↑</span>
    </a>
  )
}