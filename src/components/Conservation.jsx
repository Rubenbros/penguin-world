import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function Conservation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { number: '18', label: 'Especies en el mundo' },
    { number: '10', label: 'Especies amenazadas' },
    { number: '90%', label: 'Colonias en riesgo para 2100' },
    { number: '50%', label: 'Declive en algunas poblaciones' }
  ]

  return (
    <section id="conservation" className="conservation">
      <motion.div
        ref={ref}
        className="conservation-content"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="conservation-image"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=800&q=80"
            alt="Pinguinos en su habitat"
          />
          <div className="conservation-image-overlay"></div>
        </motion.div>

        <motion.div
          className="conservation-text"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="section-label">Proteccion</p>
          <h3>Conservacion de los Pinguinos</h3>
          <p>
            El cambio climatico representa la mayor amenaza para los pinguinos. El derretimiento del hielo marino afecta directamente su habitat y fuentes de alimento. En 2022, se registro el primer fallo reproductivo masivo de pinguinos emperador.
          </p>
          <p>
            Dos tercios de las especies de pinguinos estan clasificadas como amenazadas en la Lista Roja de la UICN. El pinguino africano fue recientemente elevado a "en peligro critico" con menos de 10,000 parejas reproductoras.
          </p>

          <div className="conservation-stats">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="conservation-stat"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <span className="conservation-stat-number">{stat.number}</span>
                <span className="conservation-stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="https://www.worldwildlife.org/species/penguin"
            target="_blank"
            rel="noopener noreferrer"
            className="conservation-cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ayuda a protegerlos
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Conservation
