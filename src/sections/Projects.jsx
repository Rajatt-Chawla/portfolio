import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github, Layers, Plus } from 'lucide-react';
import ProjectModal from '../components/ProjectModal';
import './Projects.css';

const projects = [
  {
    title: "AI Prompt Enhancer",
    subtitle: "Content Multiplier & Auditor",
    repo: "https://github.com/Rajatt-Chawla/AI-prompt-enhancer",
    image: "./projects/ai-prompt.png",
    tech: ["Next.js", "Ollama", "Tailwind"],
    fullDesc: "A next-generation AI prompt enhancement tool that analyzes, scores, diagnoses, and transforms your prompts with advanced intelligence. Features include Prompt IQ Scoring, Intelligent Diagnosis, and Multi-Level Enhancement (Refined, Expert, Power Prompt).",
    features: [
      "Prompt IQ Scoring (0-100)",
      "5-Dimensional Analysis (Clarity, Specificity, Creativity, Structure, AI Compatibility)",
      "Platform-Aware Modes (ChatGPT, Claude, Midjourney, Coding, Research)",
      "Intelligent Diagnosis with improvement suggestions"
    ],
    video: null,
    outputs: [
      "./projects/ai-prompt/Screenshot (1).png",
      "./projects/ai-prompt/Screenshot 2026-02-23 140124.png",
      "./projects/ai-prompt/Screenshot 2026-02-23 140227.png",
      "./projects/ai-prompt/Screenshot 2026-02-23 140254.png"
    ],
    demoLink: "#"
  },
  {
    title: "ATS Resume Screening",
    subtitle: "Resume analysis tool",
    repo: "https://github.com/Rajatt-Chawla/ATS-Resume-Screening",
    image: "./projects/ats-resume.jpg",
    tech: ["FastAPI", "NLP", "React"],
    fullDesc: "A full-stack AI-powered web application that analyzes resumes against job descriptions to provide match scores, missing keywords, skill gap analysis, and personalized improvement suggestions. Support for PDF and DOCX formats.",
    features: [
      "AI-powered similarity score using sentence transformers",
      "Identifies missing keywords from JD in resume",
      "AI-generated personalized improvement suggestions",
      "Tailored professional summary generation"
    ],
    video: null,
    outputs: [
      "./projects/ats-resume/1772445822033.jpg",
      "./projects/ats-resume/1772445822212.jpg",
      "./projects/ats-resume/1772445822662.jpg",
      "./projects/ats-resume/1772445822921.jpg"
    ],
    demoLink: "#"
  },
  {
    title: "Career Roadmap AI",
    subtitle: "AI-driven career pathing",
    repo: "https://github.com/Rajatt-Chawla/career-Roadmap-AI",
    image: "./projects/career-roadmap.jpg",
    tech: ["FastAPI", "Next.js", "PostgreSQL", "OpenAI"],
    fullDesc: "A dynamic personalized career roadmap engine that generates timeline-based career paths. Includes skill gap analysis, interactive visualization using React Flow, and concrete action items with time estimates.",
    features: [
      "Deterministic gap scoring with dependency tracking",
      "Interactive React Flow roadmap graphs",
      "Weekly execution plans with time estimates",
      "Progressive complexity portfolio project suggestions"
    ],
    video: null,
    outputs: [
      "./projects/career-roadmap/1772710125115.jpg",
      "./projects/career-roadmap/1772710125366.jpg",
      "./projects/career-roadmap/1772710125594.jpg",
      "./projects/career-roadmap/1772710126042.jpg",
      "./projects/career-roadmap/1772710126078.jpg"
    ],
    demoLink: "#"
  },
  {
    title: "Transcript to Chat",
    subtitle: "Meeting Whisperer/Summarizer",
    repo: "https://github.com/Rajatt-Chawla/transcript-to-chat",
    image: "./projects/transcript-to-chat.jpg",
    tech: ["FastAPI", "Whisper", "LangChain"],
    fullDesc: "Transforms meeting audio and YouTube videos into actionable intelligence through transcription, summarization, RAG-powered chat, and automated email generation.",
    features: [
      "Accurate audio transcription using Whisper",
      "YouTube video transcript extraction",
      "Smart summarization (Key topics, Decisions, Action items)",
      "RAG Chat System for querying meeting content"
    ],
    video: null,
    outputs: [
      "./projects/transcript-to-chat/1772459203830.jpg",
      "./projects/transcript-to-chat/1772459204891.jpg",
      "./projects/transcript-to-chat/1772459204973.jpg",
      "./projects/transcript-to-chat/1772459205574.jpg"
    ],
    demoLink: "#"
  },
  {
    title: "Chat with PDF",
    subtitle: "Document interaction",
    repo: "https://github.com/Rajatt-Chawla/Chat-with-PDF",
    image: "./projects/chat-with-pdf.png",
    tech: ["FAISS", "LangChain", "OpenAI"],
    fullDesc: "Advanced RAG system for document interaction. Features include hallucination prevention, feedback loops, and enterprise-grade architecture. Answers are generated only from PDF content.",
    features: [
      "Semantic search with vector embeddings (FAISS)",
      "Hallucination & Quality Control guardrails",
      "Multi-PDF upload and querying",
      "Rapid iteration feedback loop system"
    ],
    video: null,
    outputs: [
      "./projects/chat-with-pdf/CWP.png",
      "./projects/chat-with-pdf/CWP1.png",
      "./projects/chat-with-pdf/CWP2.png",
      "./projects/chat-with-pdf/CWP3.png"
    ],
    demoLink: "#"
  },
  {
    title: "CRM Dashboard",
    subtitle: "Next.js/Shadcn dashboard",
    repo: "https://github.com/Rajatt-Chawla/CRM-dash",
    image: "./projects/crm-dash.png",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    fullDesc: "A production-ready CRM Dashboard with lead management, customer tracking, deal pipeline (Kanban), and automated task follow-ups. Built with modern enterprise tech stack.",
    features: [
      "Role-Based Access Control (Admin, Manager, Sales)",
      "Kanban-style Deal Pipeline management",
      "Performance Reports & Analytics with Chart.js",
      "Customer relationship tracking and activity logging"
    ],
    video: "./projects/crm-demo.mp4",
    outputs: [
      "./projects/crm-dash/CRM System.png",
      "./projects/crm-dash/Dashboard.png",
      "./projects/crm-dash/activities.png",
      "./projects/crm-dash/assigning task.png",
      "./projects/crm-dash/chatbot.png",
      "./projects/crm-dash/creating new user.png",
      "./projects/crm-dash/customer data.png",
      "./projects/crm-dash/leads.png",
      "./projects/crm-dash/reports.png",
      "./projects/crm-dash/user management.png"
    ],
    demoLink: "#"
  }
];

const ProjectCard = ({ project, onOpen }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="project-card glass-morphism"
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="project-image-container" style={{ transform: "translateZ(50px)" }}>
        <img src={project.image} alt={project.title} />
        <div className="image-overlay"></div>
      </div>
      
      <div className="project-content" style={{ transform: "translateZ(30px)" }}>
        <div className="project-header">
          <Layers size={18} className="project-icon" />
          <span className="project-tech-main">{project.tech[0]}</span>
        </div>
        <h3>{project.title}</h3>
        <h4>{project.subtitle}</h4>
        
        <div className="project-links">
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            className="link-btn primary"
            onClick={() => onOpen(project)}
          >
            <Plus size={18} /> View Details
          </motion.button>
          <motion.a 
            href={project.repo} 
            target="_blank" 
            rel="noopener noreferrer" 
            whileHover={{ scale: 1.05 }} 
            className="link-btn secondary"
          >
            <Github size={18} /> Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="projects-container">
      <div className="section-header">
        <motion.h2 
          className="glow-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          PROJECTS
        </motion.h2>
        <div className="header-line"></div>
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} onOpen={handleOpenModal} />
        ))}
      </div>

      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
