import { Check, Copy } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { ExternalLink } from '../components/ExternalLink'
import { links, profile } from '../data/portfolio'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'

export function Contact() {
  const { copied, message, copy } = useCopyToClipboard()

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="border-t border-line bg-surface">
      <div className="shell py-20 md:py-28">
        <h2 id="contacto-titulo" className="display text-5xl md:text-7xl">
          Hablemos
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg text-muted">
          {profile.availability} Podés escribirme por correo o por LinkedIn.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={links.email} className="email-link">
            {profile.email}
          </a>
          <button
            type="button"
            className="button button-quiet"
            onClick={() => copy(profile.email, 'Correo copiado')}
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            Copiar correo
          </button>
          <p role="status" className="text-mint">
            {message}
          </p>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <ExternalLink href={links.linkedin} className="icon-link">
              <LinkedInIcon className="size-5" />
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={links.github} className="icon-link">
              <GitHubIcon className="size-5" />
              GitHub
            </ExternalLink>
          </li>
        </ul>
      </div>
    </section>
  )
}
