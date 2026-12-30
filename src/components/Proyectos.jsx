import Seccion from './Seccion'
import TarjetaProyecto from './TarjetaProyecto'
import { proyectos } from '../data/proyectos'

export default function Proyectos() {
  return (
    <Seccion id="proyectos" titulo="Proyectos" tono="superficie">
      <div className="grid gap-6 md:grid-cols-2">
        {proyectos.map((p) => (
          <TarjetaProyecto key={p.nombre} {...p} />
        ))}
      </div>
    </Seccion>
  )
}