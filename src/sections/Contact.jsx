import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Phone, Send, Terminal as TerminalIcon } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const containerRef = useRef(null);

  return (
    <section id="contact" className="contact-container" ref={containerRef}>
      <div className="section-header">
        <motion.h2 
          className="glow-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          CONTACT_DETAILS
        </motion.h2>
        <div className="header-line"></div>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-text">
            <p>Ready to automate the future? Let's build something intelligent together.</p>
          </div>
          
          <div className="social-links">
            <a href="mailto:rajatchawla9627@gmail.com" className="social-item glass-morphism">
              <Mail size={24} />
              <div className="social-content">
                <span>Email</span>
                <p>rajatchawla9627@gmail.com</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/rajat-chawla-a7218a228/" target="_blank" className="social-item glass-morphism">
              <Linkedin size={24} />
              <div className="social-content">
                <span>LinkedIn</span>
                <p>Rajat Chawla</p>
              </div>
            </a>
            <a href="https://github.com/Rajatt-Chawla" target="_blank" className="social-item glass-morphism">
              <Github size={24} />
              <div className="social-content">
                <span>GitHub</span>
                <p>github.com/Rajatt-Chawla</p>
              </div>
            </a>
            <a href="tel:+918950072627" className="social-item glass-morphism">
              <Phone size={24} />
              <div className="social-content">
                <span>Phone</span>
                <p>+91 8950072627</p>
              </div>
            </a>
          </div>
        </div>

        <motion.div 
          className="avatar-display-container"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="avatar-glow"></div>
          <motion.img 
            src="./avatar.png" 
            alt="AI Avatar" 
            className="avatar-image"
            animate={{ 
              y: [0, -15, 0],
              filter: ["drop-shadow(0 0 10px rgba(0, 210, 255, 0.3))", "drop-shadow(0 0 25px rgba(0, 210, 255, 0.6))", "drop-shadow(0 0 10px rgba(0, 210, 255, 0.3))"]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
        </motion.div>
      </div>
      
      <footer className="footer">
        <p>© 2026 RAJAT CHAWLA // AI OPERATING SYSTEM V2.0</p>
      </footer>
    </section>
  );
};

export default Contact;
