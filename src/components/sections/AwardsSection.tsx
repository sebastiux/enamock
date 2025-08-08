// src/components/sections/AwardsSection.tsx
import React from 'react';
import './AwardsSection.scss';

interface Award {
  year: string;
  title: string;
  organization: string;
  score?: string;
}

const AwardsSection: React.FC = () => {
  const awards: Award[] = [
    {
      year: '2024',
      title: 'Best Premium Wine Collection',
      organization: 'International Wine Excellence Awards',
      score: '98/100'
    },
    {
      year: '2024',
      title: 'Gold Medal - Reserve Cabernet',
      organization: 'World Wine Championships',
      score: '97/100'
    },
    {
      year: '2023',
      title: 'Winery of the Year',
      organization: 'Luxury Wine Magazine',
      score: '96/100'
    },
    {
      year: '2023',
      title: 'Platinum Award - Chardonnay',
      organization: 'Global Wine Critics',
      score: '99/100'
    }
  ];

  return (
    <section className="awards-section">
      <div className="container">
        <div className="awards-header">
          <h2 className="awards-title">Excellence Recognized</h2>
          <p className="awards-subtitle">Celebrating our commitment to perfection</p>
        </div>

        <div className="awards-grid">
          {awards.map((award, index) => (
            <div key={index} className="award-card">
              <div className="award-year">{award.year}</div>
              <div className="award-content">
                <h3 className="award-title">{award.title}</h3>
                <p className="award-org">{award.organization}</p>
                {award.score && (
                  <div className="award-score">
                    <span className="score-number">{award.score}</span>
                    <span className="score-label">Points</span>
                  </div>
                )}
              </div>
              <div className="award-decoration">
                <svg viewBox="0 0 100 100" className="medal-icon">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <text x="50" y="55" textAnchor="middle" className="medal-text">★</text>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;