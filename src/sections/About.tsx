import { profile } from '../data/portfolio'

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="border-y border-line bg-surface">
      <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <h2 id="sobre-mi-titulo" className="text-lg font-semibold text-mint">
            Sobre mí
          </h2>
          <p className="mt-4 text-3xl leading-tight font-medium text-balance md:text-4xl">{profile.statement}</p>
        </div>
        <div className="max-w-[62ch] space-y-5 text-lg text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
