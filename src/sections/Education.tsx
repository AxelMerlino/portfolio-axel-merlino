import { ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { Section } from '../components/Section'
import { degree, otherEducation, redHatCourses } from '../data/portfolio'

export function Education() {
  return (
    <Section id="formacion" title="Educación y formación">
      <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col rounded-lg bg-raised p-6 md:p-9">
          <h3 className="display text-3xl text-balance">{degree.title}</h3>
          <p className="mt-4 text-lg">{degree.institution}</p>
          <p className="mt-1 text-muted">{degree.period}</p>
          <p className="mt-2 font-medium text-mint">{degree.status}</p>
          <ul className="mt-10 space-y-5 border-t border-line pt-6 lg:mt-auto">
            {otherEducation.map((item) => (
              <li key={item.title}>
                <p className="font-semibold">{item.title}</p>
                <p className="text-muted">
                  {item.institution}
                  {item.period ? `, ${item.period}` : null}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-line p-6 md:p-9">
          <h3 className="text-2xl font-semibold">Cursos de Red Hat</h3>
          <p className="mt-2 text-muted">Cursos completados de Linux y OpenShift. No son certificaciones de examen.</p>
          <ul className="mt-6">
            {redHatCourses.map((course) => (
              <li key={course.code} className="course">
                <p className="display text-xl text-mint">{course.code}</p>
                <div>
                  <p className="font-medium">{course.name}</p>
                  {course.date ? <p className="text-sm text-muted">{course.date}</p> : null}
                </div>
                {course.credentialUrl ? (
                  <ExternalLink href={course.credentialUrl} className="icon-link" context={`de ${course.code} en Credly`}>
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                    Ver credencial
                  </ExternalLink>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
