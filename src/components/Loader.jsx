import { motion } from 'framer-motion'

function Loader() {
  return (
    <motion.div
      className="loader"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="loader-penguin"></div>
      <motion.p
        className="loader-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        PENGUIN WORLD
      </motion.p>
    </motion.div>
  )
}

export default Loader
