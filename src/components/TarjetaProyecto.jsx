export default function TarjetaProyecto({ nombre, descripcion, nota, tecnologias, pendiente, accion = 'Ver proyecto', url, captura }) {
  return (
    <article className="flex flex-col border border-texto/15 bg-fondo p-3 transition-[translate,border-color,box-shadow] duration-300 hover:shadow-[8px_8px_0_0_rgb(248_250_252_/_0.2)] motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1">
      <div className="aspect-video overflow-hidden border border-texto/10 bg-superficie/50">
        {captura ? (
          <img src={captura} alt={`Captura de ${nombre}`} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-sm text-texto/60">Captura próximamente</div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 px-3 pb-3 pt-6">
        <h3 className="font-display text-2xl font-bold md:text-3xl">{nombre}</h3>
        <p className="text-texto/75">{descripcion}</p>
        {nota && <p className="border-l-2 border-verde pl-3 text-sm text-texto/65">{nota}</p>}

        <ul aria-label="Tecnologías" className="mt-auto flex flex-wrap gap-2 text-sm">
          {tecnologias.length ? (
            tecnologias.map((t) => (
              <li key={t} className="border border-gris/30 px-2 py-1 text-gris">{t}</li>
            ))
          ) : (
            <li className="border border-dashed border-texto/25 px-2 py-1 text-texto/60">
              Tecnologías por {pendiente ? 'completar' : 'añadir'}
            </li>
          )}
        </ul>

        <div className="flex min-h-16 items-end border-t border-texto/10 pt-4">
          {url ? (
            <a href={url} target="_blank" rel="noreferrer" className="btn btn-secundario !py-2 text-sm">
              {accion} <span aria-hidden="true" className="ml-2">↗</span>
            </a>
          ) : (
            <span className="py-2 text-sm text-texto/60">
              {pendiente ? 'Ficha en preparación' : `${accion} (pronto)`}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}