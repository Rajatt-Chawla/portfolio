import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './BootingScreen.css';

const BootingScreen = () => {
  const [logs, setLogs] = useState([]);
  const logsToDisplay = [
    "Initializing Rajat AI Core...",
    "Loading Neural Network modules...",
    "Connecting to Automation Engine...",
    "Syncing LLM Application Developer profile...",
    "Bypassing standard portfolio protocols...",
    "Booting Rajat AI Portfolio..."
  ];

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < logsToDisplay.length) {
        setLogs(prev => [...prev, logsToDisplay[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className="boot-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="boot-terminal">
        <div className="terminal-header">
          <div className="dot red"></div>
          <div className="dot yellow"></div>
          <div className="dot green"></div>
          <span className="terminal-title">RAJAT_AI_SYSTEM_LOADER</span>
        </div>
        <div className="terminal-content">
          {logs.map((log, index) => (
            <div key={index} className="terminal-line">
              <span className="prompt">{" >"}</span> {log}
            </div>
          ))}
          {logs.length === logsToDisplay.length && (
            <motion.div 
              className="loading-bar-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div 
                className="loading-progress"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, ease: "linear" }}
              />
            </motion.div>
          )}
        </div>
      </div>
      <div className="scanline"></div>
    </motion.div>
  );
};

export default BootingScreen;
