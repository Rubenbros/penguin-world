import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const speciesData = [
  {
    name: 'Pinguino Emperador',
    scientific: 'Aptenodytes forsteri',
    image: 'https://images.unsplash.com/photo-1462888210965-cdf193fb74de?w=800&q=80',
    height: '100-130 cm',
    weight: '22-45 kg',
    habitat: 'Antartida'
  },
  {
    name: 'Pinguino Rey',
    scientific: 'Aptenodytes patagonicus',
    image: 'https://images.unsplash.com/photo-1517783999520-f068d7431a60?w=800&q=80',
    height: '85-95 cm',
    weight: '9-17 kg',
    habitat: 'Islas Subantarticas'
  },
  {
    name: 'Pinguino Adelie',
    scientific: 'Pygoscelis adeliae',
    image: 'https://images.unsplash.com/photo-1598439210625-5067c578f3f6?w=800&q=80',
    height: '46-71 cm',
    weight: '3.6-6 kg',
    habitat: 'Costa Antartica'
  },
  {
    name: 'Pinguino Gentoo',
    scientific: 'Pygoscelis papua',
    image: 'https://images.unsplash.com/photo-1555169062-013468b47731?w=800&q=80',
    height: '70-90 cm',
    weight: '4.5-8.5 kg',
    habitat: 'Peninsula Antartica'
  },
  {
    name: 'Pinguino Barbijo',
    scientific: 'Pygoscelis antarcticus',
    image: 'https://images.unsplash.com/photo-1509515837298-2c67a3933321?w=800&q=80',
    height: '68-76 cm',
    weight: '3.2-5.3 kg',
    habitat: 'Islas Antárticas'
  },
  {
    name: 'Pinguino Africano',
    scientific: 'Spheniscus demersus',
    image: 'https://images.unsplash.com/photo-1567784177951-6fa58317e16b?w=800&q=80',
    height: '60-70 cm',
    weight: '2.1-3.7 kg',
    habitat: 'Sudafrica'
  }
]

function SpeciesCard({ species, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      className="species-card"
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
    >
      <img src={species.image} alt={species.name} className="species-card-image" />
      <div className="species-card-overlay">
        <h3 className="species-card-name">{species.name}</h3>
        <p className="species-card-scientific">{species.scientific}</p>
        <div className="species-card-info">
          <div className="species-card-stat">
            <span className="species-card-stat-label">Altura</span>
            <span className="species-card-stat-value">{species.height}</span>
          </div>
          <div className="species-card-stat">
            <span className="species-card-stat-label">Peso</span>
            <span className="species-card-stat-value">{species.weight}</span>
          </div>
          <div className="species-card-stat">
            <span className="species-card-stat-label">Habitat</span>
            <span className="species-card-stat-value">{species.habitat}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function Species() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })

  return (
    <section id="species" className="species">
      <motion.div
        ref={headerRef}
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">Biodiversidad</p>
        <h2 className="section-title">Especies de Pinguinos</h2>
        <p className="section-description">
          Existen 18 especies de pinguinos en el mundo, cada una adaptada de forma unica a su entorno. Desde el majestuoso Emperador hasta el pequeno Azul, descubre la diversidad de estas fascinantes aves.
        </p>
      </motion.div>

      <div className="species-grid">
        {speciesData.map((species, index) => (
          <SpeciesCard key={species.name} species={species} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Species
