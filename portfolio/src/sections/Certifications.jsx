import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import './Certifications.css';

const certs = [
  "AWS Academy Graduate",
  "AI – Accenture",
  "Project Management – LSBF",
  "Software Engineering – Wells Fargo",
  "Enhanced Medical Imaging with AI",
  "Python Programming",
  "Core Java",
  "C Programming",
  "Deloitte Technology Internship"
];

const Certifications = () => {
  return (
    <section id="certifications" className="certs-container">
      <div className="section-header">
        <motion.h2 
          className="glow-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          CERTIFICATIONS
        </motion.h2>
        <div className="header-line"></div>
      </div>

      <div className="certs-grid">
        {certs.map((cert, i) => (
          <motion.div 
            key={i}
            className="cert-card glass-morphism"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ 
              y: -8, 
              borderColor: 'var(--neon-purple)',
              boxShadow: '0 0 20px rgba(157, 80, 187, 0.2)' 
            }}
          >
            <div className="cert-content">
              <ShieldCheck className="cert-icon" size={24} />
              <p>{cert}</p>
            </div>
            <div className="hologram-refraction"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
