import Seccion from './Seccion'

const pilares = [
  {
    titulo: 'Aprender',
    texto: 'Me gusta entender cómo funcionan las cosas y aprender paso a paso, a prueba y error, probando cosas por mi cuenta.',
    borde: 'border-t-azul',
  },
  {
    titulo: 'Crear',
    texto: 'Disfruto montando ideas desde cero, cacharreando con proyectos o juegos y viendo cómo cobran forma.',
    borde: 'border-t-cian',
  },
  {
    titulo: 'Evolucionar',
    texto: 'Busco siempre mejorar lo que hago, apoyarme en lo que voy descubriendo y seguir creciendo con las prácticas de FCT.',
    borde: 'border-t-verde',
  },
]

export default function SobreMi() {
  return (
    <Seccion id="sobre-mi" titulo="Sobre mí" tono="superficie">
      <p className="max-w-3xl text-base leading-relaxed text-texto/80 md:text-lg">
        Soy estudiante de Desarrollo de Aplicaciones Web. Me gusta aprender de
        forma constante, entender cómo funcionan las cosas y probar nuevas
        herramientas. Busco construir una base sólida y convertir cada
        idea en una oportunidad para mejorar.
      </p>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {pilares.map(({ titulo, texto, borde }) => (
          <li
            key={titulo}
            className={`border border-t-4 border-texto/10 bg-fondo p-6 transition-[translate] duration-200 motion-safe:hover:-translate-y-1 ${borde}`}
          >
            <h3 className="font-display text-2xl font-bold">{titulo}</h3>
            <p className="mt-3 text-sm leading-relaxed text-texto/75 md:text-base">
              {texto}
            </p>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}