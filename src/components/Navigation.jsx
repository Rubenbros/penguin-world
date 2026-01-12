import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function Navigation({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { id: 'hero', label: 'Inicio' },
    { id: 'species', label: 'Especies' },
    { id: 'facts', label: 'Curiosidades' },
    { id: 'gallery', label: 'Galeria' },
    { id: 'conservation', label: 'Conservacion' }
  ]

  const navClass = scrolled ? 'navigation scrolled' : 'navigation'

  return (
    <motion.nav
      className={navClass}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <a href="#hero" className="nav-logo">
        Penguin<span>World</span>
      </a>
      <ul className="nav-links">
        {links.map(link => (
          <li key={link.id}>
            <a
              href={'#' + link.id}
              className={activeSection === link.id ? 'active' : ''}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}

export default Navigation
