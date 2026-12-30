// Para añadir un proyecto, copia el modelo, pégalo dentro de la lista y quita las //
//
//   {
//     nombre: 'Nombre del proyecto',
//     descripcion: 'Qué hace y para quién es, en una o dos frases.',
//     nota: 'Opcional: aviso o contexto. Borra la línea si no hace falta.',
//     tecnologias: ['HTML', 'CSS', 'JavaScript'],
//     accion: 'Ver proyecto',
//     url: null, // 'https://...' cuando esté publicado
//     captura: null, // '/capturas/nombre.png'
//   },
//
// Tamaño de las capturas:
//   - 1280 x 720 px (formato 16:9, horizontal).
//   - PNG o WebP, a ser posible de menos de 300 KB.
//   - Guárdalas en public/capturas/.
//   - Deja lo importante centrado: si la proporción es otra, los bordes se recortan.

export const proyectos = [
  {
    nombre: 'JuntosLauncher',
    descripcion: 'Nació para ayudar a una persona mayor muy cercana a videollamar a los suyos y jugar a sus juegos de siempre. Convierte la pantalla de inicio de Android en botones grandes y claros, con contactos favoritos, fotos, radio y administración protegida con PIN.',
    nota: 'Idea y decisiones propias; código Kotlin generado con Google AI Studio.',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    accion: 'Ver repositorio',
    url: 'https://github.com/nayarabastida6/JuntosLauncher',
    captura: '/capturas/juntoslauncher.png',
  },
  {
    nombre: 'Tapete Azul',
    descripcion: 'Proyecto académico sobre agentes de IA, desarrollado con Google AI Studio. Reúne Blackjack, 4 en Raya y Generala, con partidas locales, contra bots (con Minimax en 4 en Raya) y salas privadas online en tiempo real.',
    tecnologias: ['TypeScript', 'React', 'Node.js', 'WebSockets', 'Tailwind CSS', 'Minimax'],
    accion: 'Ver proyecto',
    url: 'https://tapeteazul.ai.studio/',
    captura: '/capturas/tapeteazul.png',
  },
  {
    nombre: 'Nayara Labs',
    descripcion: 'Este portfolio: una web adaptable para presentar mi formación y mis proyectos, con navegación por secciones y animaciones que respetan las preferencias de movimiento.',
    nota: 'Proyecto en constante evolución, con ayuda de herramientas de desarrollo asistido.',
    tecnologias: ['React', 'Tailwind CSS', 'Vite'],
    accion: 'Ver portfolio',
    url: 'https://nayara-labs.vercel.app/',
    captura: '/capturas/nayaralabs.png',
  },
]