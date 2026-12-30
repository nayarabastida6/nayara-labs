import Header from './components/Header'
import Hero from './components/Hero'
import SobreMi from './components/SobreMi'
import Tecnologias from './components/Tecnologias'
import Proyectos from './components/Proyectos'
import Contacto from './components/Contacto'
import VolverArriba from './components/VolverArriba'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SobreMi />
        <Tecnologias />
        <Proyectos />
        <Contacto />
      </main>
      <footer className="border-t border-texto/10 px-6 py-8 text-center text-sm text-texto/60">
        Nayara Labs, portfolio de Nayara Bastida
      </footer>
      <VolverArriba />
    </>
  )
}