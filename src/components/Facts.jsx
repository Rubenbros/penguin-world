import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const factsData = [
  {
    icon: '🏊',
    title: 'Nadadores Expertos',
    text: 'Los pinguinos pueden nadar hasta 36 km/h. El pinguino Gentoo es el mas rapido, alcanzando velocidades impresionantes bajo el agua y pudiendo sumergirse hasta 200 metros de profundidad.'
  },
  {
    icon: '💎',
    title: 'Propuesta con Piedras',
    text: 'Algunos pinguinos macho buscan la piedra perfecta para regalar a las hembras como parte del cortejo. Si ella acepta, usaran la piedra para construir su nido juntos.'
  },
  {
    icon: '🥶',
    title: 'Resistencia Extrema',
    text: 'Los pinguinos emperadores soportan temperaturas de -60°C. Su plumaje tiene tres capas y una gruesa capa de grasa que los protege del frio antartico.'
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Padres Dedicados',
    text: 'Los machos emperador incuban el huevo durante 65 dias en pleno invierno antartico, sin comer, mientras las hembras buscan alimento en el mar.'
  },
  {
    icon: '🦴',
    title: 'Pinguinos Gigantes',
    text: 'Hace 30 millones de años existieron pinguinos del tamano de humanos. Los fosiles encontrados en Nueva Zelanda muestran especies de hasta 1.6 metros de altura.'
  },
  {
    icon: '🧭',
    title: 'Navegantes Innatos',
    text: 'Los pinguinos pueden orientarse usando el campo magnetico de la Tierra y reconocer a su pareja entre miles de individuos por su canto unico.'
  }
]

function FactCard({ fact, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="fact-card"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="fact-icon">{fact.icon}</div>
      <h3 className="fact-title">{fact.title}</h3>
      <p className="fact-text">{fact.text}</p>
    </motion.div>
  )
}

function Facts() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })

  return (
    <section id="facts" className="facts">
      <motion.div
        ref={headerRef}
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">Sabias que...</p>
        <h2 className="section-title">Datos Curiosos</h2>
        <p className="section-description">
          Los pinguinos son criaturas extraordinarias con comportamientos y habilidades que te sorprenderan. Descubre algunos de los datos mas fascinantes sobre estas aves.
        </p>
      </motion.div>

      <div className="facts-container">
        {factsData.map((fact, index) => (
          <FactCard key={fact.title} fact={fact} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Facts
