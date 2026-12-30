import { tecnologias } from '../data/tecnologias'

const stack = tecnologias.flatMap((grupo) => grupo.items.map((item) => item.nombre))
// Se repite para que la cinta cubra también las pantallas muy anchas
const cinta = [...stack, ...stack]

export default function Hero() {
  return (
    <section id="inicio" className="flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip">
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-4 px-6 pt-2 text-center md:grid-cols-2 lg:grid-cols-[1fr_1.6fr_1fr] lg:text-left">
        <h1 className="entrada relative z-10 pt-6 font-display text-[clamp(3.75rem,18vw,7rem)] font-extrabold leading-[0.85] tracking-tighter md:col-span-2 md:text-center lg:col-span-1 lg:pt-0 lg:text-left lg:text-[clamp(4rem,7vw,5.75rem)]">
          <span className="block">NAYARA</span>
          <span className="block">BASTIDA</span>
          <span aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-20 bg-verde lg:mx-0" />
        </h1>

        <div className="relative mx-auto w-full max-w-xl self-end md:order-last lg:order-none lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgb(0_184_255/0.34),rgb(0_26_255/0.22)_45%,rgb(0_26_255/0.07)_72%,transparent)] lg:-inset-x-[18%]"
          />
          <img
            src="/memoji.webp"
            alt="Memoji de Nayara asomada tras su portátil"
            className="flotar relative mx-auto max-h-[calc(100svh-10rem)] min-h-64 w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_90%,transparent)]"
          />
        </div>

        <div className="entrada relative z-10 pb-8 [animation-delay:150ms] lg:pb-0">
          <p className="mx-auto max-w-sm font-display text-2xl font-extrabold leading-snug tracking-tight lg:mx-0 xl:text-3xl">
            No solo quiero entender la tecnología, <span className="text-verde">quiero crear con ella.</span>
          </p>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm lg:justify-start">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-verde" />
            Disponible para prácticas de FCT
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#proyectos" className="btn btn-primario">Ver proyectos</a>
            <a href="#contacto" className="btn btn-secundario">Contactar</a>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-hidden border-t border-texto/15 py-3 text-xs font-medium uppercase tracking-widest text-texto/80 motion-safe:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max hover:[animation-play-state:paused] motion-safe:animate-[cinta-infinita_80s_linear_infinite] motion-reduce:w-full">
          {[0, 1].map((mitad) => (
            <ul
              key={mitad}
              aria-label={mitad === 0 ? 'Tecnologías' : undefined}
              aria-hidden={mitad === 1}
              className={`flex shrink-0 items-center gap-18 pr-18 ${
                mitad === 1 ? 'motion-reduce:hidden' : 'motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-2 motion-reduce:px-6'
              }`}
            >
              {cinta.map((nombre, i) => (
                <li
                  key={i}
                  aria-hidden={i >= stack.length || undefined}
                  className={`whitespace-nowrap ${i >= stack.length ? 'motion-reduce:hidden' : ''}`}
                >
                  {nombre}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}