// src/components/AgeVerification.tsx
import React, { useState, useEffect } from 'react';
import './AgeVerification.scss';

const AgeVerification: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [birthDate, setBirthDate] = useState({ day: '', month: '', year: '' });
  const [error, setError] = useState('');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('ageVerified');
    if (!verified) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { day, month, year } = birthDate;
    
    if (!day || !month || !year) {
      setError('Please enter your complete date of birth');
      return;
    }

    const birthDateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    const today = new Date();
    const age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }

    if (age >= 21) {
      localStorage.setItem('ageVerified', 'true');
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        document.body.style.overflow = 'auto';
      }, 800);
    } else {
      setError('You must be 21 years or older to enter this site');
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`age-verification ${isExiting ? 'age-verification--exiting' : ''}`}>
      <div className="age-verification__overlay" />
      <div className="age-verification__modal">
        <div className="age-verification__content">
          <div className="age-verification__logo">
            <h1>ENA</h1>
            <span>Premium Wines</span>
          </div>
          
          <h2 className="age-verification__title">Welcome</h2>
          <p className="age-verification__subtitle">
            Please verify your age to continue
          </p>

          <form onSubmit={handleSubmit} className="age-verification__form">
            <div className="date-inputs">
              <input
                type="number"
                placeholder="DD"
                min="1"
                max="31"
                value={birthDate.day}
                onChange={(e) => setBirthDate({ ...birthDate, day: e.target.value })}
                className="date-input"
              />
              <span className="separator">/</span>
              <input
                type="number"
                placeholder="MM"
                min="1"
                max="12"
                value={birthDate.month}
                onChange={(e) => setBirthDate({ ...birthDate, month: e.target.value })}
                className="date-input"
              />
              <span className="separator">/</span>
              <input
                type="number"
                placeholder="YYYY"
                min="1900"
                max={new Date().getFullYear()}
                value={birthDate.year}
                onChange={(e) => setBirthDate({ ...birthDate, year: e.target.value })}
                className="date-input date-input--year"
              />
            </div>

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="submit-button">
              Enter Site
            </button>
          </form>

          <p className="age-verification__disclaimer">
            By entering this site, you agree to our 
            <a href="/terms"> Terms of Use</a> and 
            <a href="/privacy"> Privacy Policy</a>.
            <br />
            Please enjoy our wines responsibly.
          </p>
        </div>

        <div className="age-verification__decoration">
          <svg viewBox="0 0 200 200" className="wine-glass">
            <path d="M100 20 L80 80 Q80 120 100 130 Q120 120 120 80 L100 20 Z" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"/>
            <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth="2"/>
            <line x1="80" y1="170" x2="120" y2="170" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default AgeVerification;