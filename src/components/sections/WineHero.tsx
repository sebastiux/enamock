import React from 'react'
import { motion } from 'framer-motion'
import './WineHero.scss'

const WineHero: React.FC = () => {
  return (
    <section className="wine-hero">
      <div className="wine-hero__wrapper">
        <motion.div 
          className="wine-hero__content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="wine-hero__title">Our Premium Wines</h1>
          <p className="wine-hero__subtitle">
            Crafted with passion, enjoyed with elegance
          </p>
        </motion.div>
        <div className="wine-hero__image">
          <img 
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1600" 
            alt="Premium wine collection"
          />
        </div>
      </div>
    </section>
  )
}

export default WineHero
