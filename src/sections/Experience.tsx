import { Section } from '../components/Section'
import { TechList } from '../components/TechList'
import { jobs } from '../data/portfolio'

export function Experience() {
  return (
    <Section id="experiencia" title="Experiencia">
      <ol className="timeline">
        {jobs.map((job) => (
          <li key={job.id} className="timeline-entry">
            <p className="timeline-date">{job.period}</p>
            <div className="min-w-0">
              <h3 className="display text-2xl md:text-3xl">{job.company}</h3>
              <p className="mt-1 text-lg font-medium text-mint">{job.role}</p>
              <p className="mt-4 max-w-[60ch] text-lg text-muted">{job.summary}</p>

              {job.responsibilities ? (
                <ul className="bento mt-8">
                  {job.responsibilities.map((item) => (
                    <li key={item.id} className="bento-tile">
                      <h4 className="text-xl font-semibold">{item.title}</h4>
                      <p className="mt-2 mb-6 text-muted">{item.description}</p>
                      <TechList items={item.technologies} label={`Tecnologías de ${item.title}`} className="mt-auto" />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
