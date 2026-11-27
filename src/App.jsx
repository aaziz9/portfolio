import { useEffect } from 'react'
import { startSmoothScroll } from './lib/motion'
import Navbar from './components/Navbar'
import Cover from './components/Cover'
import Profile from './components/Profile'
import Experience from './components/Experience'
import Projects from './components/Projects'
import { Skills, Education } from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <a href="#profile" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Cover />
        <Profile />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
