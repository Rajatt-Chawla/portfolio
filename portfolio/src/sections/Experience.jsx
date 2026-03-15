import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    role: "Solution Architect",
    company: "EMB Global",
    period: "June 2023 – September 2024",
    highlights: [
      "Designed system architectures and workflows",
      "Created SRS, FRD, BRD documentation",
      "Collaborated with developers for implementation",
      "Conducted bug testing and system analysis"
    ]
  },
  {
    role: "Business Analyst Intern",
    company: "EMB Global",
    period: "Jan 2023 – June 2023",
    highlights: [
      "Analyzed business requirements",
      "Supported project management cycles"
    ]
  },
  {
    role: "IBM Project Internship",
    company: "IBM (Remote)",
    period: "June 2022 – July 2022",
    highlights: [
      "Developed IoT Home Automation System",
      "Implemented hardware-software integration"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="experience-container">
      <div className="section-header">
        <motion.h2 
          className="glow-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          EXPERIENCE
        </motion.h2>
        <div className="header-line"></div>
      </div>

      <div className="experience-timeline">
        {experiences.map((exp, i) => (
          <motion.div 
            key={i}
            className="exp-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="exp-left">
              <div className="exp-dot">
                <Briefcase size={16} />
              </div>
              <div className="exp-connector"></div>
            </div>
            <div className="exp-right glass-morphism">
              <div className="exp-header">
                <h3>{exp.role}</h3>
                <span className="exp-company">{exp.company}</span>
                <span className="exp-period"><Calendar size={14} /> {exp.period}</span>
              </div>
              <ul className="exp-highlights">
                {exp.highlights.map((h, idx) => (
                  <li key={idx}><span>//</span> {h}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
