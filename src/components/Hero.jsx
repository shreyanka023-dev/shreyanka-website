import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Send, 
  BrainCircuit, 
  Cpu, 
  Database, 
  ScanFace,
  Terminal,
  Activity
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="section-container hero-container">
        {/* Left Column: Text & CTAs */}
        <div className="hero-content">
          {/* Status Badge */}
          <div className="hero-status-pill">
            <span className="status-indicator">
              <span className="status-dot" />
              <span className="status-ping" />
            </span>
            <span className="status-text">Undergraduate Portfolio • AI & Data Science</span>
          </div>

          {/* Salutation */}
          <div className="hero-intro">
            <span className="hero-greeting">Hi, I'm</span>
            <h1 className="hero-name">{personalInfo.name}</h1>
          </div>

          {/* Large Heading */}
          <h2 className="hero-headline">
            B.Tech Student <span className="headline-divider">|</span>{' '}
            <span className="hero-gradient-text">Artificial Intelligence & Data Science</span>
          </h2>

          {/* Supporting Text */}
          <p className="hero-description">
            "{personalInfo.tagline}"
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <a
              href="#projects"
              className="btn-primary hero-btn"
              onClick={(e) => scrollToSection(e, 'projects')}
            >
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="btn-secondary hero-btn"
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              <span>Contact Me</span>
              <Send size={16} />
            </a>
          </div>

          {/* Micro Tech Tags */}
          <div className="hero-tech-pills">
            <span className="tech-pill">
              <BrainCircuit size={14} className="pill-icon text-cyan" />
              <span>Generative AI</span>
            </span>
            <span className="tech-pill">
              <ScanFace size={14} className="pill-icon text-purple" />
              <span>Computer Vision</span>
            </span>
            <span className="tech-pill">
              <Database size={14} className="pill-icon text-blue" />
              <span>Data Analytics</span>
            </span>
            <span className="tech-pill">
              <Cpu size={14} className="pill-icon text-emerald" />
              <span>IoT Systems</span>
            </span>
          </div>
        </div>

        {/* Right Column: Futuristic AI Neural Visual Element */}
        <div className="hero-visual-col" aria-hidden="true">
          <div className="ai-core-visual">
            {/* Glowing Orbit Rings */}
            <div className="orbit-ring orbit-ring-outer" />
            <div className="orbit-ring orbit-ring-middle" />
            <div className="orbit-ring orbit-ring-inner" />

            {/* Central Neural Hub */}
            <div className="central-neural-hub">
              <div className="hub-core-glow" />
              <div className="hub-icon-container">
                <BrainCircuit size={48} className="hub-icon" />
              </div>
              <div className="hub-radar" />
            </div>

            {/* Floating Satellite Feature Nodes */}
            <div className="feature-node node-top-left glass-card animate-float">
              <div className="node-icon-bg bg-cyan">
                <Sparkles size={16} />
              </div>
              <div className="node-info">
                <span className="node-title">Generative AI</span>
                <span className="node-subtitle">Exploring Models</span>
              </div>
            </div>

            <div className="feature-node node-top-right glass-card animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="node-icon-bg bg-purple">
                <ScanFace size={16} />
              </div>
              <div className="node-info">
                <span className="node-title">Computer Vision</span>
                <span className="node-subtitle">Image Processing</span>
              </div>
            </div>

            <div className="feature-node node-bottom-left glass-card animate-float" style={{ animationDelay: '3s' }}>
              <div className="node-icon-bg bg-emerald">
                <Cpu size={16} />
              </div>
              <div className="node-info">
                <span className="node-title">IoT Systems</span>
                <span className="node-subtitle">Automated Toll</span>
              </div>
            </div>

            <div className="feature-node node-bottom-right glass-card animate-float" style={{ animationDelay: '2.2s' }}>
              <div className="node-icon-bg bg-blue">
                <Terminal size={16} />
              </div>
              <div className="node-info">
                <span className="node-title">Python & C</span>
                <span className="node-subtitle">Core Logic</span>
              </div>
            </div>

            {/* Activity Status Chip */}
            <div className="live-metric-card glass-card">
              <Activity size={15} className="metric-icon" />
              <span>Status: Exploring AI & Problem Solving</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
