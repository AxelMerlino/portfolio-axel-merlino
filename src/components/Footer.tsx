import { links, navigation, profile, site } from '../data/portfolio'
import { ExternalLink } from './ExternalLink'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-8 py-10 text-sm text-muted md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-semibold text-ink">{profile.fullName}</p>
          <p className="mt-1">{profile.location}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap sm:gap-x-6">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="footer-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <ExternalLink href={links.github} className="footer-link">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={links.linkedin} className="footer-link">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.repoUrl} className="footer-link">
              Código de este sitio
            </ExternalLink>
          </li>
        </ul>
      </div>
    </footer>
  )
}
