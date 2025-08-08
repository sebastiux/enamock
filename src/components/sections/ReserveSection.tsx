// src/components/sections/ReserveSection.tsx
import React from 'react';
import './ReserveSection.scss';

const ReserveSection: React.FC = () => {
  return (
    <section className="reserve-section">
      <div className="reserve-wrapper">
        <div className="reserve-content">
          <span className="reserve-label">INTRODUCING</span>
          <h2 className="reserve-title">The Eco-Luxury Collection</h2>
          <p className="reserve-subtitle">Where Sustainability Meets Sophistication</p>
          
          <div className="reserve-description">
            <p>
              Experience the future of premium wine packaging. Our revolutionary eco-luxury vessels 
              represent a bold reimagining of how fine wine should be presented and preserved.
            </p>
            <p>
              Crafted from innovative sustainable materials, each vessel is a masterpiece of design 
              that protects our exceptional wines while protecting our planet.
            </p>
          </div>

          <div className="packaging-features">
            <div className="feature">
              <div className="feature-icon">◈</div>
              <h4>Innovative Materials</h4>
              <p>Premium recycled aluminum and plant-based composites that exceed traditional packaging in both beauty and performance</p>
            </div>
            <div className="feature">
              <div className="feature-icon">✦</div>
              <h4>Zero Compromise</h4>
              <p>Advanced preservation technology ensures perfect wine quality while eliminating 90% of packaging carbon footprint</p>
            </div>
            <div className="feature">
              <div className="feature-icon">★</div>
              <h4>Collectors Edition</h4>
              <p>Limited production vessels that redefine luxury packaging, each numbered and authenticated for exclusivity</p>
            </div>
          </div>

          <div className="sustainability-stats">
            <div className="stat">
              <span className="stat-number">90%</span>
              <span className="stat-label">Less Carbon</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Recyclable</span>
            </div>
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Reusable</span>
            </div>
          </div>

          <div className="reserve-cta">
            <a href="#" className="reserve-button">Discover the Collection</a>
            <p className="availability">Limited Release • By Invitation Only</p>
          </div>
        </div>

        <div className="reserve-visual">
          <div className="package-showcase">
            <img 
              src="https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&q=80" 
              alt="Eco-Luxury Wine Package" 
              className="package-image"
            />
            <div className="package-glow"></div>
          </div>
          
          <div className="design-elements">
            <div className="element element-1">Sustainable Luxury</div>
            <div className="element element-2">Zero Waste Design</div>
            <div className="element element-3">Award Winning</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReserveSection;