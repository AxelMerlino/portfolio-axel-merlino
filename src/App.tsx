import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { SkipLink } from './components/SkipLink'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Stack } from './sections/Stack'

export default function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Stack />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
