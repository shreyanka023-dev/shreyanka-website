import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  Building, 
  Sparkles, 
  BookOpen,
  CheckCircle,
  HelpCircle,
  FileCode
} from 'lucide-react';
import { educationData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section-padding education-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            Education <span className="section-title-highlight">Journey</span>
          </h2>
          <p className="section-subtitle">
            Formal undergraduate engineering curriculum in Artificial Intelligence and Data Science.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="education-timeline">
          {educationData.map((item, index) => (
            <div key={index} className="timeline-item">
              {/* Timeline Marker Node */}
              <div className="timeline-marker">
                <div className="timeline-node">
                  <GraduationCap size={20} className="node-icon" />
                  <span className="pulse-ring" />
                </div>
                <div className="timeline-line" />
              </div>

              {/* Timeline Card */}
              <div className="timeline-content-card glass-card">
                <div className="card-status-bar">
                  <span className="degree-type-badge">Undergraduate Degree</span>
                  <span className="pursuing-badge">
                    <span className="live-dot" />
                    <span>{item.status}</span>
                  </span>
                </div>

                <h3 className="degree-title">{item.degree}</h3>
                <h4 className="specialization-title">{item.specialization}</h4>

                <p className="education-desc">
                  {item.description}
                </p>

                {/* Key Study Pillars */}
                <div className="study-pillars">
                  <div className="pillar-item">
                    <BookOpen size={16} className="pillar-icon text-cyan" />
                    <span>Foundational AI & Algorithms</span>
                  </div>
                  <div className="pillar-item">
                    <Sparkles size={16} className="pillar-icon text-purple" />
                    <span>Data Science & Analytical Methods</span>
                  </div>
                  <div className="pillar-item">
                    <FileCode size={16} className="pillar-icon text-blue" />
                    <span>Python & C Programming</span>
                  </div>
                </div>

                {/* Future Customization Guide / Designated Placeholders */}
                <div className="placeholders-notice-box">
                  <div className="notice-header">
                    <HelpCircle size={15} className="notice-icon" />
                    <span className="notice-title">Profile Customization Notice</span>
                  </div>
                  <p className="notice-text">
                    In accordance with strict verification guidelines, specific college name and graduation year are kept as configurable placeholders below. You can easily populate them inside <code>portfolioData.js</code>.
                  </p>
                  <div className="placeholder-tags">
                    <span className="placeholder-tag">
                      <Building size={13} />
                      <span>Institution: {item.placeholders.institution}</span>
                    </span>
                    <span className="placeholder-tag">
                      <Calendar size={13} />
                      <span>Batch: {item.placeholders.batch}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
