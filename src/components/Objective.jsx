import React from 'react';
import { 
  Target, 
  Quote, 
  Sparkles, 
  Compass, 
  Rocket, 
  BrainCircuit,
  TrendingUp
} from 'lucide-react';
import { careerObjective } from '../data/portfolioData';
import './Objective.css';

export default function Objective() {
  return (
    <section id="objective" className="section-padding objective-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Target size={14} />
            <span>Future Vision</span>
          </div>
          <h2 className="section-title">
            Career <span className="section-title-highlight">Objective</span>
          </h2>
          <p className="section-subtitle">
            Long-term commitment to advancing AI capabilities and solving real-world technological challenges.
          </p>
        </div>

        {/* Feature Quote Card */}
        <div className="objective-card glass-card">
          <div className="objective-card-glow" />
          
          <div className="quote-icon-container">
            <Quote size={36} className="quote-icon" />
          </div>

          <div className="objective-statement-wrapper">
            <blockquote className="objective-quote">
              "{careerObjective.statement}"
            </blockquote>
          </div>

          <div className="objective-footer">
            <div className="mission-badges">
              <span className="mission-badge">
                <Rocket size={14} className="text-cyan" />
                <span>Continuous Skill Evolution</span>
              </span>
              <span className="mission-badge">
                <BrainCircuit size={14} className="text-purple" />
                <span>Generative AI & Vision</span>
              </span>
              <span className="mission-badge">
                <TrendingUp size={14} className="text-emerald" />
                <span>Impact-Driven Solutions</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
