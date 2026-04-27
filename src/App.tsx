import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { ContactFooter } from './components/ContactFooter'

function App() {
  return (
    <div className="min-h-svh bg-bg">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <ContactFooter />
      </main>
    </div>
  )
}

export default App
