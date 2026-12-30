import {
  siHtml5, siCss3, siPhp, siSymfony, siJavascript, siTypescript, siReact, siAstro,
  siGit, siGithub, siNeovim, siVisualstudiocode, siFigma, siDocker,
} from 'simple-icons'

// La IA no tiene logotipo: se usa un destello dibujado a mano
const destello = { path: 'M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z' }

export const tecnologias = [
  {
    grupo: 'Frontend',
    items: [
      { nombre: 'HTML', icono: siHtml5 },
      { nombre: 'CSS', icono: siCss3 },
      { nombre: 'JavaScript', icono: siJavascript },
      { nombre: 'TypeScript', icono: siTypescript },
      { nombre: 'React', icono: siReact },
      { nombre: 'Astro', icono: siAstro },
    ],
  },
  {
    grupo: 'Backend y datos',
    items: [
      { nombre: 'PHP', icono: siPhp },
      { nombre: 'Symfony', icono: siSymfony },
      { nombre: 'Docker', icono: siDocker },
    ],
  },
  {
    grupo: 'Herramientas',
    items: [
      { nombre: 'Git', icono: siGit },
      { nombre: 'GitHub', icono: siGithub },
      { nombre: 'Neovim', icono: siNeovim },
      { nombre: 'VSCode', icono: siVisualstudiocode },
      { nombre: 'Figma', icono: siFigma },
      { nombre: 'Inteligencia Artificial', icono: destello },
    ],
  },
]