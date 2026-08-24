import React from 'react';
import { 
  Terminal, 
  ArrowUp, 
  Heart,
  ExternalLink,
  Code2
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Interests', href: '#interests' },
  { label: 'Objective', href: '#objective' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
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
    <footer className="portfolio-footer">
      <div className="section-container footer-container">
        {/* Footer Top Bar */}
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-icon-wrapper">
                <Terminal size={18} />
              </div>
              <span className="footer-brand-title">{personalInfo.name}</span>
            </div>
            <p className="footer-tagline">
              B.Tech in Artificial Intelligence & Data Science. Exploring Generative AI, Computer Vision, and IoT.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="footer-nav-block">
            <span className="footer-heading">Quick Links</span>
            <ul className="footer-nav-list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer-nav-link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Profiles & Placeholders */}
          <div className="footer-social-block">
            <span className="footer-heading">Profiles</span>
            <p className="social-note">
              Configurable profile placeholders for easy future addition:
            </p>
            <div className="social-links-row">
              {/* GitHub Placeholder */}
              {personalInfo.socialLinks.github ? (
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon size={18} />
                  <span>GitHub</span>
                </a>
              ) : (
                <div className="social-btn placeholder-btn" title="Set in portfolioData.js">
                  <GithubIcon size={18} />
                  <span>GitHub (Placeholder)</span>
                </div>
              )}

              {/* LinkedIn Placeholder */}
              {personalInfo.socialLinks.linkedin ? (
                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon size={18} />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <div className="social-btn placeholder-btn" title="Set in portfolioData.js">
                  <LinkedinIcon size={18} />
                  <span>LinkedIn (Placeholder)</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © 2026 {personalInfo.name} <span className="footer-divider">|</span> Artificial Intelligence & Data Science
          </p>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
