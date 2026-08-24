import React, { useState } from 'react';
import { 
  FolderGit2, 
  Radio, 
  ArrowRight, 
  ExternalLink, 
  Layers, 
  Sparkles,
  Info
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import './Projects.css';

const iconMap = {
  Radio: Radio,
  FolderGit2: FolderGit2,
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding projects-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={14} />
            <span>Featured Work</span>
          </div>
          <h2 className="section-title">
            Key <span className="section-title-highlight">Projects</span>
          </h2>
          <p className="section-subtitle">
            Hands-on implementations demonstrating practical IoT automation and algorithmic problem solving.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="projects-grid">
          {projectsData.map((project, index) => {
            const IconComp = iconMap[project.icon] || Layers;
            return (
              <div key={project.id} className="project-card glass-card">
                {/* Project Card Top Bar */}
                <div className="project-top-meta">
                  <div className="project-badge-pill">
                    <Sparkles size={12} className="text-cyan" />
                    <span>{project.badge}</span>
                  </div>
                  <span className="project-category-tag">{project.category}</span>
                </div>

                {/* Project Header Info */}
                <div className="project-header">
                  <div className="project-icon-box">
                    <IconComp size={24} className="project-icon" />
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                </div>

                {/* Project Description */}
                <p className="project-description">
                  {project.description}
                </p>

                {/* Project Tags */}
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Action Row */}
                <div className="project-card-footer">
                  <button
                    type="button"
                    className="btn-primary btn-sm project-btn"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                  >
                    <span>View Project Details</span>
                    <ArrowRight size={15} />
                  </button>

                  <span className="project-status-hint">
                    <Info size={13} />
                    <span>Configurable Repo Link</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
