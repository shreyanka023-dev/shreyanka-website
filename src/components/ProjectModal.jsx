import React, { useEffect } from 'react';
import { 
  X, 
  Layers, 
  CheckCircle2, 
  Cpu, 
  Code2, 
  Sparkles, 
  ExternalLink, 
  Info,
  Radio,
  FolderGit2
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import './ProjectModal.css';

const iconMap = {
  Radio: Radio,
  FolderGit2: FolderGit2,
};

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const IconComp = iconMap[project.icon] || Layers;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <IconComp size={22} />
            </div>
            <div>
              <span className="modal-category">{project.category}</span>
              <h3 className="modal-title">{project.title}</h3>
            </div>
          </div>

          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Close project modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* Main Description */}
          <div className="modal-section">
            <h4 className="modal-subheading">Project Overview</h4>
            <p className="modal-description-text">{project.description}</p>
          </div>

          {/* Key Implementation Highlights */}
          {project.extendedDetails?.highlights && (
            <div className="modal-section">
              <h4 className="modal-subheading">Key Highlights & Implementation</h4>
              <ul className="modal-highlights-list">
                {project.extendedDetails.highlights.map((item, idx) => (
                  <li key={idx} className="highlight-item">
                    <CheckCircle2 size={16} className="highlight-icon text-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Learnings */}
          {project.extendedDetails?.keyLearning && (
            <div className="modal-learning-card">
              <div className="learning-badge">Core Takeaway</div>
              <p className="learning-text">{project.extendedDetails.keyLearning}</p>
            </div>
          )}

          {/* Tags */}
          <div className="modal-section">
            <h4 className="modal-subheading">Technologies & Concepts</h4>
            <div className="modal-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-badge">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Repository Links & Placeholders */}
          <div className="modal-links-section">
            <div className="repo-status-note">
              <Info size={15} className="text-cyan" />
              <span>
                Project repository links can be plugged into <code>portfolioData.js</code> once published.
              </span>
            </div>

            <div className="modal-action-buttons">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-sm"
                >
                  <GithubIcon size={16} />
                  <span>View Repository</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="btn-secondary btn-sm disabled-link-btn"
                  title="Placeholder: Configure in portfolioData.js"
                >
                  <GithubIcon size={16} />
                  <span>GitHub Repo (Placeholder)</span>
                </button>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-sm"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="btn-secondary btn-sm disabled-link-btn"
                  title="Placeholder: Configure in portfolioData.js"
                >
                  <ExternalLink size={16} />
                  <span>Live Showcase (Placeholder)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
