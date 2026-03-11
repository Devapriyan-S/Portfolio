import React from 'react'
import StarsBg from './components/StarsBg/StarsBg'
import Navigation from './components/Navigation/Navigation'
import HeroSection from './components/HeroSection/HeroSection'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'

function App() {
  return (
    <>
      <StarsBg />
      <Navigation />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <div className="section-divider">✦ ✦ ✦</div>
        <Skills />
        <div className="section-divider">✦ ✦ ✦</div>
        <Experience />
        <div className="section-divider">✦ ✦ ✦</div>
        <Projects />
        <div className="section-divider">✦ ✦ ✦</div>
        <Contact />
      </main>
    </>
  )
}

export default App
