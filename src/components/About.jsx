import React from 'react';
import { 
  UserCheck, 
  GraduationCap, 
  Code2, 
  FolderGit2, 
  Cpu, 
  Sparkles, 
  CheckCircle2,
  Terminal,
  BrainCircuit
} from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';
import './About.css';

// Dynamic icon mapper for highlight cards
const iconMap = {
  GraduationCap: GraduationCap,
  Code2: Code2,
  FolderGit2: FolderGit2,
  Cpu: Cpu,
};

export default function About() {
  return (
    <section id="about" className="section-padding about-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <UserCheck size={14} />
            <span>Profile Overview</span>
          </div>
          <h2 className="section-title">
            About <span className="section-title-highlight">Me</span>
          </h2>
          <p className="section-subtitle">
            A dedicated undergraduate aspiring to solve impactful real-world challenges through AI, data intelligence, and smart engineering.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="about-grid">
          {/* Left Column: Narrative Card */}
          <div className="about-narrative-card glass-card">
            <div className="card-ambient-glow" />
            
            <div className="card-top-bar">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="terminal-path">profile / shreyanka.ai</span>
            </div>

            <div className="narrative-body">
              <div className="profile-badge-line">
                <span className="profile-role-tag">
                  <BrainCircuit size={15} />
                  <span>AI & Data Science Student</span>
                </span>
                <span className="profile-status-tag">Status: {personalInfo.status}</span>
              </div>

              <h3 className="narrative-heading">
                Driven by curiosity for intelligent algorithms & applied technology.
              </h3>

              <p className="narrative-paragraph">
                {aboutData.summary}
              </p>

              {/* Core Attributes Pills */}
              <div className="attributes-grid">
                {aboutData.coreAttributes.map((attr) => (
                  <div key={attr.title} className="attribute-item">
                    <CheckCircle2 size={18} className="attribute-icon" />
                    <div>
                      <h4 className="attribute-title">{attr.title}</h4>
                      <p className="attribute-desc">{attr.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Statistics & Highlight Cards */}
          <div className="about-stats-column">
            <h4 className="stats-column-title">
              <span>Quick Snapshot</span>
              <Sparkles size={16} className="text-cyan" />
            </h4>

            <div className="stats-cards-grid">
              {aboutData.highlights.map((item, idx) => {
                const IconComponent = iconMap[item.icon] || Sparkles;
                return (
                  <div key={idx} className="stat-card glass-card">
                    <div className="stat-icon-wrapper">
                      <IconComponent size={22} />
                    </div>
                    <div className="stat-content">
                      <div className="stat-value">{item.value}</div>
                      <div className="stat-label">{item.label}</div>
                      <div className="stat-subtext">{item.subtext}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Practical Focus Note */}
            <div className="practical-focus-card glass-card">
              <div className="focus-indicator" />
              <p className="focus-text">
                <strong>Focus:</strong> Bridging foundational programming (Python & C) with emerging domains in Generative AI, Computer Vision, and IoT automation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
