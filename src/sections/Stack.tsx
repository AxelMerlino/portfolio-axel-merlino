import { RequestStack } from '../components/RequestStack'
import { Section } from '../components/Section'

export function Stack() {
  return (
    <Section
      id="stack"
      title="Stack tecnológico"
      intro="Ordenado como viaja un request: entra por la interfaz, llega a la base de datos y vuelve."
    >
      <RequestStack />
    </Section>
  )
}
