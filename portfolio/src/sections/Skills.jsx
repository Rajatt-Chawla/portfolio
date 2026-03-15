import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const skillGroups = [
  {
    category: "AI / ML",
    skills: ["RAG", "LangChain", "Prompt Engineering", "LLM Apps", "NLP", "Embeddings", "Vector Search", "Computer Vision"]
  },
  {
    category: "Programming",
    skills: ["Python", "SQL", "REST APIs", "Node.js", "React"]
  },
  {
    category: "AI Tools",
    skills: ["Cursor AI", "Codex", "Claude Code", "Antigravity", "Loveable"]
  },
  {
    category: "Data & Analytics",
    skills: ["Pandas", "NumPy", "Streamlit", "Data Visualization"]
  },
  {
    category: "Product & Docs",
    skills: ["SRS", "BRD", "FRD", "PRD", "User Stories"]
  },
  {
    category: "Security",
    skills: ["Security-first Design", "Vulnerability Awareness", "TryHackMe (Top 1%)"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skills-container">
      <div className="section-header">
        <motion.h2 
          className="glow-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          TECHNICAL SKILLS
        </motion.h2>
        <div className="header-line"></div>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, groupIdx) => (
          <motion.div 
            key={groupIdx}
            className="skill-group glass-morphism"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIdx * 0.1 }}
          >
            <h3 className="group-title">{group.category}</h3>
            <div className="skills-list">
              {group.skills.map((skill, i) => (
                <motion.div 
                  key={i}
                  className="skill-item"
                  whileHover={{ 
                    scale: 1.05, 
                    color: 'var(--neon-blue)',
                    boxShadow: '0 0 15px var(--glow-blue)' 
                  }}
                >
                  <span className="skill-dot"></span>
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="skill-galaxy-meta">
        <p>// Synchronizing expertise across dimensions...</p>
      </div>
    </section>
  );
};

export default Skills;
