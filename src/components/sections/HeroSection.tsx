import React from 'react'
import { motion } from 'framer-motion'
import './HeroSection.scss'

const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero__media">
        <img 
          src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=2000&q=80" 
          alt="Wine vineyard at sunset"
        />
        <div className="hero__overlay"></div>
      </div>
      
      <div className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero__text"
        >
          <h1 className="hero__title">Our Wines</h1>
          <p className="hero__subtitle">
            Where tradition meets evolution
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>Scroll to explore</span>
        <div className="hero__scroll-arrow"></div>
      </motion.div>
    </section>
  )
}

export default HeroSection