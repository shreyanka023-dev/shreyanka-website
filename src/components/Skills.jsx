import React from 'react';
import { 
  Code2, 
  Terminal, 
  BrainCircuit, 
  Database, 
  Eye, 
  Layers, 
  Cpu, 
  Lightbulb, 
  Sparkles,
  CheckCircle2,
  CpuIcon
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import './Skills.css';

const iconMap = {
  BrainCircuit: BrainCircuit,
  Database: Database,
  Eye: Eye,
  Layers: Layers,
  Cpu: Cpu,
  Lightbulb: Lightbulb,
  Code2: Code2,
  Terminal: Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding skills-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Code2 size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="section-title-highlight">Competencies</span>
          </h2>
          <p className="section-subtitle">
            Core programming foundations and domain competencies in Artificial Intelligence and Data Science.
          </p>
        </div>

        {/* Section Subsection 1: Programming Languages */}
        <div className="skills-block">
          <div className="subsection-header">
            <h3 className="subsection-title">
              <Terminal size={18} className="text-cyan" />
              <span>Programming Languages</span>
            </h3>
            <span className="skills-compliance-tag">Honest Categorization • No Arbitrary %</span>
          </div>

          <div className="programming-grid">
            {skillsData.programmingLanguages.map((lang) => {
              const IconComp = iconMap[lang.icon] || Code2;
              return (
                <div key={lang.name} className="prog-lang-card glass-card">
                  <div className="lang-header">
                    <div className="lang-icon-box">
                      <IconComp size={24} />
                    </div>
                    <div className="lang-meta">
                      <h4 className="lang-name">{lang.name}</h4>
                      <span className="lang-badge">{lang.badge}</span>
                    </div>
                  </div>

                  <p className="lang-details">{lang.details}</p>

                  <div className="lang-footer">
                    <span className="lang-category-tag">
                      <CheckCircle2 size={14} />
                      <span>{lang.category}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Subsection 2: Technical Areas & Domains */}
        <div className="skills-block" style={{ marginTop: '3.5rem' }}>
          <div className="subsection-header">
            <h3 className="subsection-title">
              <BrainCircuit size={18} className="text-purple" />
              <span>Technical & Domain Focus</span>
            </h3>
            <span className="skills-compliance-tag">Applied Concepts</span>
          </div>

          <div className="technical-areas-grid">
            {skillsData.technicalAreas.map((area) => {
              const AreaIcon = iconMap[area.icon] || Sparkles;
              return (
                <div key={area.title} className="tech-area-card glass-card">
                  <div className="area-icon-container">
                    <AreaIcon size={22} className="area-icon" />
                  </div>
                  <div className="area-info">
                    <div className="area-tag-pill">{area.label}</div>
                    <h4 className="area-title">{area.title}</h4>
                    <p className="area-desc">{area.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
