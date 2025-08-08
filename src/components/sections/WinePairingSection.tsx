// src/components/sections/WinePairingSection.tsx
import React, { useState } from 'react';
import './WinePairingSection.scss';

interface Pairing {
  wine: string;
  foods: string[];
  description: string;
  image: string;
}

const WinePairingSection: React.FC = () => {
  const [selectedPairing, setSelectedPairing] = useState(0);

  const pairings: Pairing[] = [
    {
      wine: 'Cabernet Sauvignon',
      foods: ['Grilled Steak', 'Aged Cheese', 'Dark Chocolate'],
      description: 'Bold and structured, perfect with rich, hearty dishes',
      image: 'https://images.unsplash.com/photo-1546944517-4f38480ff03c?w=800&q=80'
    },
    {
      wine: 'Chardonnay',
      foods: ['Lobster', 'Creamy Pasta', 'Roasted Chicken'],
      description: 'Buttery and elegant, complements seafood and cream sauces',
      image: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=800&q=80'
    },
    {
      wine: 'Pinot Noir',
      foods: ['Salmon', 'Mushroom Risotto', 'Duck'],
      description: 'Light and versatile, pairs beautifully with delicate flavors',
      image: 'https://images.unsplash.com/photo-1606756121784-425e98f96592?w=800&q=80'
    }
  ];

  return (
    <section className="wine-pairing">
      <div className="container">
        <h2 className="wine-pairing__title">Perfect Pairings</h2>
        <p className="wine-pairing__subtitle">Discover the ideal companions for our wines</p>

        <div className="pairing-showcase">
          <div className="pairing-image">
            <img src={pairings[selectedPairing].image} alt={pairings[selectedPairing].wine} />
            <div className="pairing-overlay">
              <h3>{pairings[selectedPairing].wine}</h3>
              <p>{pairings[selectedPairing].description}</p>
            </div>
          </div>

          <div className="pairing-selector">
            {pairings.map((pairing, index) => (
              <div
                key={index}
                className={`pairing-card ${selectedPairing === index ? 'active' : ''}`}
                onClick={() => setSelectedPairing(index)}
              >
                <h4>{pairing.wine}</h4>
                <div className="food-tags">
                  {pairing.foods.map((food, i) => (
                    <span key={i} className="food-tag">{food}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WinePairingSection;