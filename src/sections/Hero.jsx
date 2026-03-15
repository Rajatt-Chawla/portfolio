import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Download, Send, Play, Volume2 } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null,
      threshold: 0.2, // 20% visibility
    };

    const callback = (entries) => {
      entries.forEach((entry) => {
        if (videoRef.current) {
          if (entry.isIntersecting) {
            // Play when entering view
            videoRef.current.play().catch(err => console.log("Video auto-play blocked or interrupted"));
          } else {
            // Pause when leaving view
            videoRef.current.pause();
          }
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="hero-container">
      <div className="hero-content">
        <div className="hero-text">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-badge"
          >
            <span className="pulse"></span> AI SYSTEMS INITIALIZED
          </motion.div>

          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            RAJAT CHAWLA
          </motion.h1>

          <motion.div 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className="typing-text">AI Builder | Automation Engineer | LLM Application Developer</span>
          </motion.div>

          <motion.p 
            className="hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            “Building AI Systems that Think, Learn, and Automate.”
          </motion.p>

          <div className="hero-stats">
            {[
              { label: 'Projects Built', value: '10+' },
              { label: 'AI Tools Used', value: '12+' },
              { label: 'Experience', value: '1+ Year' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
              >
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <a href="#projects" className="btn btn-primary">
              <MousePointer2 size={18} /> View Projects
            </a>
            <a href="./resume.pdf" className="btn btn-secondary">
              <Download size={18} /> Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              <Send size={18} /> Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div 
          ref={containerRef}
          className="hero-video-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <video 
            ref={videoRef}
            src="./Video Project 1.mp4" 
            loop 
            playsInline
            className="hero-video"
            autoPlay
            muted
          />
          {!isPlaying && (
            <motion.div 
              className="video-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <button className="play-intro-btn" onClick={handlePlayVideo}>
                <div className="play-icon-pulse">
                  <Play size={32} fill="white" />
                </div>
                <span>Play Intro with Audio</span>
              </button>
            </motion.div>
          )}
          {isPlaying && (
            <div className="audio-indicator">
              <Volume2 size={16} />
              <span>Audio Active</span>
            </div>
          )}
        </motion.div>
      </div>
      
      <div className="scroll-indicator">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="scroll-dot"
        />
      </div>
    </div>
  );
};

export default Hero;
