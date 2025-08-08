// src/components/sections/WineExperienceSection.tsx
import React, { useState } from 'react';
import './WineExperienceSection.scss';

interface Experience {
  title: string;
  description: string;
  image: string;
  details: string[];
}

const WineExperienceSection: React.FC = () => {
  const [activeExperience, setActiveExperience] = useState(0);

  const experiences: Experience[] = [
    {
      title: 'The Art of Tasting',
      description: 'Discover the nuanced layers of our meticulously crafted wines',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
      details: ['Complex flavor profiles', 'Expertly balanced tannins', 'Lingering finish']
    },
    {
      title: 'Exclusive Collections',
      description: 'Limited releases that define luxury and sophistication',
      image: 'https://images.unsplash.com/photo-1586370434639-0fe43b2d32e6?w=800&q=80',
      details: ['Hand-selected batches', 'Numbered bottles', 'Collector editions']
    },
    {
      title: 'Private Cellars',
      description: 'Temperature-controlled sanctuaries for our finest vintages',
      image: 'https://images.unsplash.com/photo-1571204829887-4e57efc82b97?w=800&q=80',
      details: ['Optimal aging conditions', 'Rare vintage library', 'Members-only access']
    }
  ];

  return (
    <section className="wine-experience">
      <div className="container">
        <div className="experience-header">
          <h2 className="experience-title">The ENA Experience</h2>
          <p className="experience-subtitle">Where excellence meets exclusivity</p>
        </div>

        <div className="experience-showcase">
          <div className="experience-visual">
            <div className="image-wrapper">
              <img 
                src={experiences[activeExperience].image} 
                alt={experiences[activeExperience].title}
                className="experience-image"
              />
              <div className="image-overlay"></div>
            </div>
            
            <div className="experience-details">
              {experiences[activeExperience].details.map((detail, index) => (
                <div key={index} className="detail-item">
                  <span className="detail-icon">✦</span>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="experience-content">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`experience-card ${activeExperience === index ? 'active' : ''}`}
                onClick={() => setActiveExperience(index)}
              >
                <div className="card-number">0{index + 1}</div>
                <h3 className="card-title">{exp.title}</h3>
                <p className="card-description">{exp.description}</p>
                <div className="card-indicator"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WineExperienceSection;