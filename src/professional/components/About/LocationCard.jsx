import React from 'react';
import { MapPin } from 'lucide-react';
import './LocationCard.css';

export default function LocationCard() {
  return (
    <div className="about-glass-card location-card">
      <div className="location-icon-container">
        <div className="radar-ring radar-1" />
        <div className="radar-ring radar-2" />
        <div className="location-icon-circle">
          <MapPin size={22} className="location-pin-svg" />
        </div>
      </div>
      <div className="location-info-group">
        <span className="location-label">LOCATION</span>
        <h4 className="location-city">Chennai, India</h4>
        <p className="location-desc">
          Open to opportunities and collaborations across India and remotely.
        </p>
      </div>
    </div>
  );
}
