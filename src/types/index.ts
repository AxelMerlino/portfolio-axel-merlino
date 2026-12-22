export interface NavItem {
  id: string
  label: string
}

export interface Responsibility {
  id: string
  title: string
  description: string
  technologies: string[]
}

export interface Job {
  id: string
  company: string
  role: string
  period: string
  summary: string
  responsibilities?: Responsibility[]
}

export interface StackLayer {
  id: string
  title: string
  description: string
  /** Tecnologías que se muestran en grande dentro de la capa. */
  lead?: string
  items: string[]
}

export interface ProjectImage {
  /** Ruta sin ancho ni extensión: `${src}-${width}.webp`. */
  src: string
  alt: string
  widths: [number, number]
  height: number
}

export interface Project {
  id: string
  title: string
  description: string
  problem?: string
  solution?: string
  technologies: string[]
  image: ProjectImage
  repoUrl: string
  demoUrl?: string
}

export interface Course {
  code: string
  name: string
  date?: string
  credentialUrl?: string
}

export interface EducationItem {
  title: string
  institution: string
  period?: string
}
