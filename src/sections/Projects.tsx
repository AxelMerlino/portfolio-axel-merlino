import { ArrowUpRight } from 'lucide-react'
import { GitHubIcon } from '../components/BrandIcons'
import { ExternalLink } from '../components/ExternalLink'
import { ProjectPicture } from '../components/ProjectPicture'
import { Section } from '../components/Section'
import { TechList } from '../components/TechList'
import { featuredProjects, practiceProjects } from '../data/portfolio'
import type { Project } from '../types'

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {project.demoUrl ? (
        <ExternalLink href={project.demoUrl} className="icon-link" context={`de ${project.title}`}>
          <ArrowUpRight className="size-5" aria-hidden="true" />
          Ver demo
        </ExternalLink>
      ) : null}
      <ExternalLink href={project.repoUrl} className="icon-link" context={`de ${project.title}`}>
        <GitHubIcon className="size-5" />
        Ver código
      </ExternalLink>
    </div>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="project-media">
        <ProjectPicture image={project.image} sizes="(min-width: 64rem) 640px, 92vw" />
      </div>
      <div className="flex flex-col p-6 md:p-9">
        <h3 className="display text-2xl text-balance md:text-3xl">{project.title}</h3>
        <p className="mt-3 text-lg">{project.description}</p>
        <dl className="mt-6 space-y-4 text-muted">
          <div>
            <dt className="font-semibold text-ink">El problema</dt>
            <dd className="mt-1">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Cómo lo resuelve</dt>
            <dd className="mt-1">{project.solution}</dd>
          </div>
        </dl>
        <TechList items={project.technologies} label={`Tecnologías de ${project.title}`} className="mt-6 mb-5" />
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

function PracticeProject({ project }: { project: Project }) {
  return (
    <article>
      <div className="overflow-hidden rounded-lg border border-line">
        <ProjectPicture
          image={project.image}
          sizes="(min-width: 48rem) 560px, 92vw"
          className="aspect-2/1 w-full object-cover object-top"
        />
      </div>
      <h4 className="mt-5 text-xl font-semibold">{project.title}</h4>
      <p className="mt-1 max-w-[52ch] text-muted">{project.description}</p>
      <TechList items={project.technologies} label={`Tecnologías de ${project.title}`} className="mt-3 mb-2" />
      <ProjectLinks project={project} />
    </article>
  )
}

export function Projects() {
  return (
    <Section
      id="proyectos"
      title="Proyectos"
      intro="Herramientas propias, con el código a la vista. Lo que hago en América Virtual es privado y está resumido en Experiencia."
    >
      <div className="space-y-8">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      </div>

      <h3 className="mt-20 text-2xl font-semibold">Sitios de práctica</h3>
      <p className="mt-2 max-w-[58ch] text-muted">
        Frontend hecho para practicar, sobre comercios de zona sur. No fueron trabajos contratados.
      </p>
      <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {practiceProjects.map((project) => (
          <PracticeProject key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
