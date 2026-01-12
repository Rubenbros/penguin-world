import { motion } from 'framer-motion'

function Hero() {
  return (
    <section id="hero" className="hero">
      <img
        src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=1920&q=80"
        alt="Pinguinos en la Antartida"
        className="hero-bg"
      />
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Descubre el fascinante mundo de los
        </motion.p>
        
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Pinguinos
        </motion.h1>
        
        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Sumérgete en una experiencia visual única y conoce a estas increíbles aves que han conquistado los lugares más extremos del planeta.
        </motion.p>
        
        <motion.a
          href="#species"
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Explorar Especies
        </motion.a>
      </div>
      
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </motion.div>
    </section>
  )
}

export default Hero
