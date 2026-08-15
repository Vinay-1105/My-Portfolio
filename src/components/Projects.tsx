import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useVelocity, useTransform } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

import editorialImg from '../assets/project_editorial_mockup.png';
import dataVizImg from '../assets/project_data_viz.png';
import designSystemImg from '../assets/project_design_system.png';

interface Project {
  num: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
}

const projectsData: Project[] = [
  {
    num: '01',
    title: 'ExigentCX',
    category: 'Full Stack Web Application',
    description: 'ExigentCX is a two-sided marketplace that connects companies with fractional CXOs (part-time C-suite executives, like a fractional CFO or CTO), so businesses that do not need or cannot afford a full-time executive can still access that expertise.',
    tags: ['React.jsx', 'Node.js', 'PostgreSQL', 'Tailwind'],
    image: editorialImg,
  },
  {
    num: '02',
    title: 'Potato Disease Classification',
    category: 'Convolution Neural Network (CNN), Deep Learning',
    description: ' Built and trained a CNN model in a 5-member team to classify potato leaf images as Healthy, Early Blight, or Late Blight, achieving 90.94% validation accuracy on the PlantVillage dataset.',
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Streamlit'],
    image: dataVizImg,
  },
  {
    num: '03',
    title: 'VendyGo',
    category: 'Full-Stack Web Application',
    description: 'VendyGo - Join India’s most advanced vendor ecosystem. Trade surplus inventory, participate in cooperative buying, and connect with thousands of verified vendors across the country.',
    tags: ['React.jsx', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Netlify'],
    image: designSystemImg,
  },
];

export const Projects: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Track velocity of mouse movements to calculate dynamic rotation/swing
  const xVelocity = useVelocity(mouseX);
  const rotateVal = useTransform(xVelocity, [-3000, 3000], [-10, 10]);

  // Smooth springs for position lag and rotation dampening
  const springConfig = { damping: 35, stiffness: 220, mass: 0.6 };
  const imageX = useSpring(mouseX, springConfig);
  const imageY = useSpring(mouseY, springConfig);
  const imageRotate = useSpring(rotateVal, { damping: 20, stiffness: 100 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate coordinates relative to the projects container
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative py-16 md:py-24 w-full px-6 md:px-12 hairline-b overflow-visible scroll-mt-24 bg-white dark:bg-black"
    >
      {/* Grid line background overlay */}
      <div className="absolute inset-0 pointer-events-none grid-hairlines opacity-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 relative z-10">
        <div>
          <div className="font-mono text-xs font-bold text-accent tracking-widest uppercase mb-4">
            04 / PROJECTS
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tightest leading-none text-black dark:text-white">
            MY<br />WORKS
          </h2>
        </div>
        <div className="font-mono text-[10px] text-black/55 dark:text-white/55 tracking-wider uppercase mt-4 md:mt-0">
          HOVER ROW TO PREVIEW / CLICK TO EXPAND
        </div>
      </div>

      {/* Projects List Container */}
      <div className="relative border-t border-black/10 dark:border-white/10 z-10">
        {projectsData.map((project, index) => (
          <div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onClick={() => setActiveProject(project)}
            className="project-row border-b border-black/10 dark:border-white/10 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-colors duration-300 relative select-none hover:bg-neutral-50/50 dark:hover:bg-neutral-900/5 cursor-pointer"
          >
            {/* Project Number (aligned to baseline of title) */}
            <div className="lg:col-span-1 font-mono text-sm font-bold text-accent pt-1 md:pt-2">
              {project.num}
            </div>

            {/* Project Title */}
            <div className="lg:col-span-5">
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black dark:text-white uppercase leading-none">
                {project.title}
              </h3>
              <span className="inline-block font-mono text-[9px] tracking-widest text-black/45 dark:text-white/45 uppercase mt-2">
                {project.category}
              </span>

              {/* Mobile Inline Image Thumbnail Preview */}
              <div className="block lg:hidden mt-4 w-full h-48 overflow-hidden border border-black/10 dark:border-white/10 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale contrast-125"
                  loading="lazy"
                />
                <div className="absolute bottom-2 right-2 bg-black/70 text-white font-mono text-[8px] px-2 py-1 uppercase tracking-widest">
                  TAP FOR CASE STUDY
                </div>
              </div>
            </div>

            {/* Project Description */}
            <div className="lg:col-span-4 font-sans text-xs md:text-sm text-black/65 dark:text-white/65 leading-relaxed font-light pt-1">
              {project.description}
            </div>

            {/* Project Tags & CTA */}
            <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between h-full space-y-4 lg:space-y-0 pt-1">
              <div className="flex flex-wrap gap-1.5 justify-start lg:justify-end">
                {project.tags.map((tag, tIndex) => (
                  <span
                    key={tIndex}
                    className="px-2 py-0.5 border border-black/15 dark:border-white/15 text-[9px] font-mono text-black/65 dark:text-white/65 uppercase bg-transparent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button className="flex items-center text-accent text-xs font-mono uppercase font-bold tracking-widest mt-4">
                CASE STUDY <ArrowUpRight size={14} className="ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Image Follower - Shared single instance */}
      <AnimatePresence>
        {hoveredIndex !== null && !activeProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute pointer-events-none z-30 hidden lg:block overflow-hidden border border-black/15 dark:border-white/15 shadow-2xl"
            style={{
              left: 0,
              top: 0,
              x: imageX,
              y: imageY,
              rotate: imageRotate,
              marginLeft: -190, // offset half of 380px width
              marginTop: -120,  // offset half of 240px height
              width: '380px',
              height: '240px',
            }}
          >
            <motion.img
              src={projectsData[hoveredIndex].image}
              alt="Project preview"
              className="w-full h-full object-cover grayscale contrast-125"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
              loading="lazy"
            />
            {/* Glassmorphic overlay */}
            <div className="absolute inset-0 bg-black/5 dark:bg-white/5 pointer-events-none mix-blend-overlay" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Typography Detail Modal */}
      <AnimatePresence>
        {activeProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 w-full h-full bg-white dark:bg-black z-50 overflow-y-auto px-6 py-24 md:px-12 flex flex-col justify-start"
          >
            {/* Grid line background overlay inside modal */}
            <div className="fixed inset-0 pointer-events-none grid-hairlines opacity-10 z-0" />

            {/* Close button */}
            <button
              onClick={() => setActiveProject(null)}
              className="fixed top-6 right-6 z-50 p-3 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-mono text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-white transition-all flex items-center justify-center shadow-lg"
              data-cursor="view"
            >
              <X size={16} className="mr-2" /> CLOSE
            </button>

            {/* Modal Content */}
            <div className="max-w-6xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-8">
              {/* Left Column: Typography Layout & details */}
              <div className="lg:col-span-6 space-y-8 text-left">
                <div>
                  <span className="font-mono text-xs font-bold text-accent tracking-widest uppercase">
                    PROJECT {activeProject.num} / {activeProject.category}
                  </span>
                  <h3 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tightest leading-none text-black dark:text-white mt-4">
                    {activeProject.title}
                  </h3>
                </div>
                <p className="font-sans text-base md:text-lg text-black/75 dark:text-white/75 font-light leading-relaxed">
                  {activeProject.description}
                </p>

                {/* Swiss Grid Info Table */}
                <div className="border-t border-b border-black/10 dark:border-white/10 py-6 space-y-4">
                  <div className="grid grid-cols-3 font-mono text-[10px] tracking-wider text-black/55 dark:text-white/55">
                    <span>ROLE</span>
                    <span className="col-span-2 text-black dark:text-white font-bold">[]</span>
                  </div>
                  <div className="grid grid-cols-3 font-mono text-[10px] tracking-wider text-black/55 dark:text-white/55">
                    <span>TIMELINE</span>
                    <span className="col-span-2 text-black dark:text-white font-bold">[]</span>
                  </div>
                  <div className="grid grid-cols-3 font-mono text-[10px] tracking-wider text-black/55 dark:text-white/55">
                    <span>TECHNOLOGIES</span>
                    <span className="col-span-2 text-black dark:text-white font-bold flex flex-wrap gap-1.5 mt-1">
                      {activeProject.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 border border-black/15 dark:border-white/15 text-[9px] uppercase">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-4 pt-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-accent text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-accent-hover transition-colors"
                  >
                    LIVE DEMO
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 border border-black dark:border-white text-black dark:text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    SOURCE CODE
                  </a>
                </div>
              </div>

              {/* Right Column: Full Mockup Image Display */}
              <div className="lg:col-span-6 border border-black/10 dark:border-white/10 overflow-hidden shadow-2xl relative">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-auto object-cover grayscale contrast-115 hover:grayscale-0 transition-all duration-700 cursor-zoom-in"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
