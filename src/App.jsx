import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects/Projects'
import Research from './components/Research'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Languages from './components/Languages'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Research />
        <Experience />
        <Certifications />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
