import React from 'react'
import { motion } from 'framer-motion'
import './WineCollection.scss'

const WineCollection: React.FC = () => {
  const wines = [
    {
      id: '1',
      name: 'Cabernet Sauvignon',
      type: 'Red Wine',
      year: 2019,
      image: 'https://images.unsplash.com/photo-1586370434639-0fe43b2d32e6?w=800&q=80',
      tasting: {
        taste: 'Bold blackcurrant with hints of cedar and tobacco',
        body: 'Full-bodied with firm tannins',
        aroma: 'Black cherry, vanilla, and spice',
        finish: 'Long and persistent with dark fruit',
        special: 'Aged 18 months in French oak barrels'
      }
    },
    {
      id: '2',
      name: 'Chardonnay',
      type: 'White Wine',
      year: 2021,
      image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80',
      tasting: {
        taste: 'Crisp apple and citrus with creamy vanilla notes',
        body: 'Medium-bodied with balanced acidity',
        aroma: 'Green apple, lemon zest, and butter',
        finish: 'Clean and refreshing with mineral notes',
        special: 'Partial malolactic fermentation for complexity'
      }
    },
    {
      id: '3',
      name: 'Rosé',
      type: 'Rosé Wine',
      year: 2022,
      image: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?w=800&q=80',
      tasting: {
        taste: 'Fresh strawberry and watermelon with floral notes',
        body: 'Light-bodied with bright acidity',
        aroma: 'Rose petals, red berries, and citrus',
        finish: 'Crisp and elegant with lingering fruit',
        special: 'Made from estate-grown Pinot Noir grapes'
      }
    }
  ]

  return (
    <section className="wine-collection section">
      <div className="container">
        <div className="wine-collection__grid">
          {wines.map((wine, index) => (
            <motion.div
              key={wine.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="wine-item"
            >
              <div className="wine-item__image">
                <img src={wine.image} alt={wine.name} />
              </div>
              
              <div className="wine-item__content">
                <h2 className="wine-item__name">{wine.name}</h2>
                
                <div className="wine-item__features">
                  <div className="feature-row">
                    <span className="feature-label">Taste</span>
                    <span className="feature-value">{wine.tasting.taste}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Body & Color</span>
                    <span className="feature-value">{wine.tasting.body}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Aroma</span>
                    <span className="feature-value">{wine.tasting.aroma}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Finish</span>
                    <span className="feature-value">{wine.tasting.finish}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">What makes it special</span>
                    <span className="feature-value">{wine.tasting.special}</span>
                  </div>
                </div>
                
                <div className="wine-item__actions">
                  <button className="btn btn--primary">
                    Buy Now
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor"/>
                    </svg>
                  </button>
                  <button className="btn btn--outline">Behind the Bottle</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WineCollection