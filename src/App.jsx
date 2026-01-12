import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import Species from './components/Species'
import Facts from './components/Facts'
import Gallery from './components/Gallery'
import Conservation from './components/Conservation'
import Navigation from './components/Navigation'
import Loader from './components/Loader'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'species', 'facts', 'gallery', 'conservation']
      const scrollPosition = window.scrollY + window.innerHeight / 3

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navigation activeSection={activeSection} />
          <main>
            <Hero />
            <Species />
            <Facts />
            <Gallery />
            <Conservation />
          </main>
          <footer className="footer">
            <p>Penguin World 2025</p>
          </footer>
        </motion.div>
      )}
    </>
  )
}

export default App
