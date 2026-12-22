import { Download } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { ExternalLink } from '../components/ExternalLink'
import { ProfilePhoto } from '../components/ProfilePhoto'
import { cv, links, profile } from '../data/portfolio'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="nombre" className="shell pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
        <div className="@container">
          <h1 id="nombre" className="display hero-name">
            {profile.firstNames.map((name) => (
              <span key={name} className="block">
                {name}{' '}
              </span>
            ))}
            <span className="block">{profile.lastName}</span>
          </h1>
        </div>
        <ProfilePhoto className="aspect-square w-40 overflow-hidden rounded-lg sm:w-56 lg:w-full" />
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-8 border-t border-line pt-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <p className="text-2xl font-semibold text-mint md:text-3xl">{profile.title}</p>
          <p className="mt-4 max-w-[58ch] text-lg text-muted">{profile.summary}</p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-3 lg:flex-col">
            <a href="#proyectos" className="button button-primary">
              Ver proyectos
            </a>
            <a href={cv.path} download={cv.fileName} className="button button-quiet">
              <Download className="size-4" aria-hidden="true" />
              Descargar CV
            </a>
          </div>
          <ul className="flex gap-6">
            <li>
              <ExternalLink href={links.github} className="icon-link">
                <GitHubIcon className="size-5" />
                GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={links.linkedin} className="icon-link">
                <LinkedInIcon className="size-5" />
                LinkedIn
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
