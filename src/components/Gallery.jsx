import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=800&q=80', alt: 'Pinguinos en grupo' },
  { src: 'https://images.unsplash.com/photo-1517783999520-f068d7431a60?w=800&q=80', alt: 'Pinguino rey' },
  { src: 'https://images.unsplash.com/photo-1462888210965-cdf193fb74de?w=800&q=80', alt: 'Pinguino emperador' },
  { src: 'https://images.unsplash.com/photo-1555169062-013468b47731?w=800&q=80', alt: 'Pinguino gentoo' },
  { src: 'https://images.unsplash.com/photo-1598439210625-5067c578f3f6?w=800&q=80', alt: 'Pinguino adelie' },
  { src: 'https://images.unsplash.com/photo-1509515837298-2c67a3933321?w=800&q=80', alt: 'Pinguino barbijo' },
  { src: 'https://images.unsplash.com/photo-1567784177951-6fa58317e16b?w=800&q=80', alt: 'Pinguino africano' },
  { src: 'https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=800&q=80', alt: 'Colonia de pinguinos' }
]

function GalleryItem({ image, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="gallery-item"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <img src={image.src} alt={image.alt} loading="lazy" />
      <div className="gallery-item-overlay">
        <span>+</span>
      </div>
    </motion.div>
  )
}

function Gallery() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })

  return (
    <section id="gallery" className="gallery">
      <motion.div
        ref={headerRef}
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">Visual</p>
        <h2 className="section-title">Galeria</h2>
        <p className="section-description">
          Una coleccion de imagenes que capturan la belleza y la personalidad unica de los pinguinos en su habitat natural.
        </p>
      </motion.div>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <GalleryItem key={index} image={image} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Gallery
