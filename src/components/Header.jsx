import useSeccionActiva from './useSeccionActiva'

const enlaces = [['sobre-mi', 'Sobre mí'], ['tecnologias', 'Tecnologías'], ['proyectos', 'Proyectos'], ['contacto', 'Contacto']]
const ids = enlaces.map(([id]) => id)

export default function Header() {
  const activa = useSeccionActiva(ids)

  return (
    <header className="sticky top-0 z-20 border-b-2 border-azul/70 bg-fondo/95 shadow-xl shadow-black/60 backdrop-blur-lg">
      <nav aria-label="Principal" className="mx-auto flex min-h-[calc(4rem-2px)] max-w-7xl flex-wrap items-center justify-between gap-x-6 px-6 py-2">
        <a href="#inicio" className="py-2 font-display text-lg font-bold">
          Nayara Labs<span className="text-verde">_</span>
        </a>
        <ul className="flex flex-wrap gap-x-4 text-sm sm:gap-x-6">
          {enlaces.map(([id, texto]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activa === id ? 'location' : undefined}
                className={`relative block py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:transition-transform after:duration-300 hover:text-texto ${
                  activa === id
                    ? 'text-texto after:scale-x-100 after:bg-verde'
                    : 'text-texto/85 after:scale-x-0 after:bg-azul hover:after:scale-x-100'
                }`}
              >
                {texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}