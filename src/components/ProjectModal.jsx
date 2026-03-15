import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Play, CheckCircle2 } from 'lucide-react';
import './ProjectModal.css';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('details');

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div 
            className="modal-container glass-morphism"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={onClose}>
              <X size={24} />
            </button>

            <div className="modal-content">
              <div className="modal-header">
                <div className="header-info">
                  <h2>{project.title}</h2>
                  <p className="subtitle">{project.subtitle}</p>
                </div>
                <div className="tech-stack">
                  {project.tech.map(t => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>

              <div className="modal-tabs">
                <button 
                  className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
                  onClick={() => setActiveTab('details')}
                >
                  Project Details
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'outputs' ? 'active' : ''}`}
                  onClick={() => setActiveTab('outputs')}
                >
                  See Outputs
                </button>
              </div>

              <div className="modal-body-wrapper">
                {activeTab === 'details' ? (
                  <div className="modal-body">
                    <div className="body-left">
                      <div className="section">
                        <h3>About the Project</h3>
                        <p>{project.fullDesc}</p>
                      </div>

                      <div className="section">
                        <h3>Key Features</h3>
                        <ul className="features-list">
                          {project.features.map((f, i) => (
                            <li key={i}>
                              <CheckCircle2 size={16} className="feature-icon" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="modal-actions">
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-github">
                          <Github size={20} /> GitHub Link
                        </a>
                        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-demo">
                          <ExternalLink size={20} /> Live Demo
                        </a>
                      </div>
                    </div>

                    <div className="body-right">
                      <div className="media-container">
                        {project.video ? (
                          <div className="video-wrapper">
                            <video 
                              src={project.video} 
                              controls 
                              autoPlay 
                              loop 
                              muted 
                              className="project-video"
                            />
                          </div>
                        ) : (
                          <div className="image-wrapper">
                            <img src={project.image} alt={project.title} className="project-image" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="outputs-gallery">
                    {project.outputs && project.outputs.length > 0 ? (
                      <div className="gallery-grid">
                        {project.outputs.map((img, i) => (
                          <motion.div 
                            key={i} 
                            className="gallery-item"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                          >
                            <img src={img} alt={`${project.title} output ${i}`} />
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="no-outputs">
                        <p>No additional output photos available for this project yet.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
