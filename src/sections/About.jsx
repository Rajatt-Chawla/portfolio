import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Rocket, GraduationCap } from 'lucide-react';
import './About.css';

const About = () => {
  const mindsets = [
    {
      icon: <Brain size={32} />,
      title: "AI Product Builder",
      desc: "Focused on creating intelligent systems that solve real-world problems through data-driven approaches."
    },
    {
      icon: <Cpu size={32} />,
      title: "Scalable Architectures",
      desc: "Designing robust and efficient system designs that can grow with evolving business needs."
    },
    {
      icon: <Rocket size={32} />,
      title: "Automation Expert",
      desc: "Leveraging state-of-the-art LLMs and automation tools to streamline workflows and boost productivity."
    }
  ];

  const education = [
    {
      degree: "MCA (AI & ML)",
      institution: "University of Petroleum and Energy Studies",
      period: "2024 – 2026"
    },
    {
      degree: "BCA (IoT)",
      institution: "University of Petroleum and Energy Studies",
      period: "2020 – 2023"
    }
  ];

  return (
    <section id="about" className="about-container">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="glow-text"
        >
          ABOUT
        </motion.h2>
        <div className="header-line"></div>
      </div>

      <div className="about-grid">
        <motion.div 
          className="about-bio"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          <p>
            I’m an <strong>AI Builder and Automation Engineer</strong> dedicated to moving AI beyond the chat box. 
            I specialize in building next-gen systems using <strong>LLM applications and RAG architectures</strong> turning complex research into practical, high-performance products that actually solve problems. 
            My goal is to bridge the gap between raw intelligence and user-centric design.
          </p>
          <div className="bio-tags">
            <span>#LLMOps</span>
            <span>#RAG</span>
            <span>#Automation</span>
            <span>#SystemsDesign</span>
          </div>
        </motion.div>

        <div className="mindset-cards">
          {mindsets.map((item, i) => (
            <motion.div 
              key={i}
              className="mindset-card glass-morphism"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(0, 210, 255, 0.2)' }}
            >
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="education-timeline">
        <div className="timeline-header">
          <GraduationCap size={24} /> <h3>Learning Path</h3>
        </div>
        <div className="timeline">
          {education.map((edu, i) => (
            <motion.div 
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-morphism">
                <span className="period">{edu.period}</span>
                <h4>{edu.degree}</h4>
                <p>{edu.institution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
