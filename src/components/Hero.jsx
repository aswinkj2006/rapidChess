import React from 'react';
import { MapPin, Clock, CalendarDays, Sword } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="animate-fade-in delay-100">
        <h2 className="hero-subtitle">
          SNSCT Presents
        </h2>
      </div>
      
      <div className="animate-fade-in delay-200">
        <h1 className="hero-title">
          RAPID CHESS
        </h1>
      </div>

      <div className="hero-details-grid animate-fade-in delay-300">
        <div className="detail-card glass-panel">
          <CalendarDays className="detail-icon" size={32} />
          <span className="detail-label">Date</span>
          <span className="detail-value">13.02.26</span>
        </div>

        <div className="detail-card glass-panel">
          <Clock className="detail-icon" size={32} />
          <span className="detail-label">Time</span>
          <span className="detail-value">9 AM - 12 PM</span>
        </div>

        <div className="detail-card glass-panel">
          <MapPin className="detail-icon" size={32} />
          <span className="detail-label">Venue</span>
          <span className="detail-value text-center">CC2, B Block<br/>(Ground Floor)</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
