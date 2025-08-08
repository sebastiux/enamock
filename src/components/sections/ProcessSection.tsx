// src/components/sections/ProcessSection.tsx
import React, { useState } from 'react';
import './ProcessSection.scss';

const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const processSteps = [
    {
      title: 'Curated Selection',
      subtitle: 'Excellence from the Start',
      description: 'Our master sommeliers carefully select only the finest grapes from premier regions, ensuring each bottle meets our exacting standards of excellence.',
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
      icon: '⟡'
    },
    {
      title: 'Artisanal Crafting',
      subtitle: 'Traditional Meets Modern',
      description: 'Time-honored winemaking techniques blend seamlessly with innovative technology, creating wines that honor tradition while embracing refinement.',
      image: 'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?w=800&q=80',
      icon: '◈'
    },
    {
      title: 'Precision Aging',
      subtitle: 'Patience Perfected',
      description: 'Each wine matures in carefully selected oak barrels, developing complex flavors and achieving the perfect balance of taste and aroma.',
      image: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=800&q=80',
      icon: '❋'
    },
    {
      title: 'Innovative Packaging',
      subtitle: 'Luxury Redefined',
      description: 'Our exclusive collection features revolutionary eco-luxury vessels crafted from sustainable materials, offering the same premium wine in sophisticated, planet-conscious packaging.',
      image: 'https://images.unsplash.com/photo-1569163139394-de4798907485?w=800&q=80',
      icon: '✧'
    },
    {
      title: 'Master Blending',
      subtitle: 'The Art of Harmony',
      description: 'Our winemaker artfully combines select vintages, creating signature blends that showcase depth, complexity, and unparalleled elegance.',
      image: 'https://images.unsplash.com/photo-1513618827672-0d7c5ad591b1?w=800&q=80',
      icon: '◆'
    },
    {
      title: 'Exclusive Release',
      subtitle: 'Your Private Collection',
      description: 'Each bottle is numbered and authenticated, ensuring you receive a genuine piece of our limited production, ready for your most special moments.',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
      icon: '★'
    }
  ];

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? processSteps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === processSteps.length - 1 ? 0 : prev + 1));
  };

  const goToStep = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="process-section">
      <div className="process-header">
        <span className="process-label">OUR PROCESS</span>
        <h2 className="process-title">The Journey to Perfection</h2>
        <p className="process-subtitle">
          Six meticulous steps transform nature's finest into liquid elegance
        </p>
      </div>

      <div className="process-container">
        <div className="process-showcase">
          <div className="image-carousel">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className={`process-image-wrapper ${index === activeIndex ? 'active' : ''}`}
              >
                <img src={step.image} alt={step.title} />
                <div className="image-overlay"></div>
              </div>
            ))}
          </div>

          <div className="process-content">
            <div className="step-indicator">
              <span className="current">0{activeIndex + 1}</span>
              <span className="divider">/</span>
              <span className="total">0{processSteps.length}</span>
            </div>

            <div className="step-icon">{processSteps[activeIndex].icon}</div>

            <div className="step-details">
              <h3 className="step-title">{processSteps[activeIndex].title}</h3>
              <h4 className="step-subtitle">{processSteps[activeIndex].subtitle}</h4>
              <p className="step-description">{processSteps[activeIndex].description}</p>
            </div>

            <div className="navigation-controls">
              <button className="nav-arrow nav-arrow--prev" onClick={handlePrevious}>
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <path d="M23 14L17 20L23 26" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </button>
              <button className="nav-arrow nav-arrow--next" onClick={handleNext}>
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <path d="M17 14L23 20L17 26" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <button
              key={index}
              className={`timeline-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => goToStep(index)}
              aria-label={`Go to step ${index + 1}`}
            >
              <span className="dot-inner"></span>
              <span className="dot-label">{step.title}</span>
            </button>
          ))}
          <div 
            className="timeline-progress" 
            style={{ width: `${(activeIndex / (processSteps.length - 1)) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Special Eco-Luxury Feature */}
      {activeIndex === 3 && (
        <div className="eco-luxury-showcase">
          <div className="eco-content">
            <h3>Eco-Luxury Collection</h3>
            <p>Experience our premium wines in revolutionary sustainable packaging</p>
            <div className="eco-features">
              <div className="eco-feature">
                <span className="feature-icon">🌿</span>
                <span>100% Recyclable Materials</span>
              </div>
              <div className="eco-feature">
                <span className="feature-icon">💎</span>
                <span>Luxury Design</span>
              </div>
              <div className="eco-feature">
                <span className="feature-icon">🌍</span>
                <span>Carbon Neutral</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProcessSection;