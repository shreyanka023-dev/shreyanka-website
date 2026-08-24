import React from 'react';
import { 
  Compass, 
  Sparkles, 
  ScanFace, 
  BarChart3, 
  BrainCircuit, 
  Network,
  ArrowUpRight
} from 'lucide-react';
import { interestsData } from '../data/portfolioData';
import './Interests.css';

const iconMap = {
  Sparkles: Sparkles,
  ScanFace: ScanFace,
  BarChart3: BarChart3,
  BrainCircuit: BrainCircuit,
  Network: Network,
};

export default function Interests() {
  return (
    <section id="interests" className="section-padding interests-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Compass size={14} />
            <span>Passions & Focus</span>
          </div>
          <h2 className="section-title">
            Areas of <span className="section-title-highlight">Interest</span>
          </h2>
          <p className="section-subtitle">
            Core technical domains and cutting-edge paradigms I am actively exploring and applying.
          </p>
        </div>

        {/* Interests Grid */}
        <div className="interests-grid">
          {interestsData.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <div key={item.id} className={`interest-card glass-card card-${index + 1}`}>
                {/* Accent glow corner */}
                <div className="card-corner-glow" />

                <div className="interest-card-header">
                  <div className="interest-icon-box">
                    <IconComponent size={24} className="interest-icon" />
                  </div>
                  <div className="card-index-indicator">0{index + 1}</div>
                </div>

                <div className="interest-card-content">
                  <h3 className="interest-title">{item.title}</h3>
                  <p className="interest-description">{item.description}</p>
                </div>

                {/* Sub-tags */}
                <div className="interest-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag-badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
