import React, { useState, useRef, useEffect } from 'react';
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
  role?: string;
  timeline?: string;
  liveUrl?: string;
  githubUrl?: string;
}

const projectsData: Project[] = [
  {
    num: '01',
    title: 'ExigentCX',
    category: 'Full Stack Web Application',
    description: 'ExigentCX is a two-sided marketplace that connects companies with fractional CXOs (part-time C-suite executives, like a fractional CFO or CTO), so businesses that do not need or cannot afford a full-time executive can still access that expertise.',
    tags: ['React.jsx', 'Node.js', 'PostgreSQL', 'Tailwind'],
    image: editorialImg,
    role: 'Full-Stack Engineer',
    timeline: '2026',
    githubUrl: 'https://github.com/Vinay-1105',
    liveUrl: 'https://cxo-ten.vercel.app/',
  },
  {
    num: '02',
    title: 'Potato Disease Classification',
    category: 'Convolution Neural Network (CNN), Deep Learning',
    description: 'Built and trained a CNN model in a 5-member team to classify potato leaf images as Healthy, Early Blight, or Late Blight, achieving 90.94% validation accuracy on the PlantVillage dataset.',
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Streamlit'],
    image: dataVizImg,
    role: 'ML / Deep Learning Engineer',
    timeline: '2025',
    githubUrl: 'https://github.com/Vinay-1105',
    liveUrl: 'https://potato-plant-disease-classification-model-using-cnn-crzcpqpdew.streamlit.app/',
  },
  {
    num: '03',
    title: 'VendyGo',
    category: 'Full-Stack Web Application',
    description: 'VendyGo - Join India’s most advanced vendor ecosystem. Trade surplus inventory, participate in cooperative buying, and connect with thousands of verified vendors across the country.',
    tags: ['React.jsx', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Netlify'],
    image: designSystemImg,
    role: 'Lead Full-Stack Engineer',
    timeline: '2026',
    githubUrl: 'https://github.com/Vinay-1105',
    liveUrl: 'https://vendygo.netlify.app/',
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

  // Handle ESC key to close modal & lock body scroll when modal is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };

    if (activeProject !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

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
          <div className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase mb-4">
            04 / PROJECTS
          </div>
          <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tightest leading-none text-black dark:text-white">
            MY<br />WORKS
          </h2>
        </div>
        <div className="font-mono text-xs font-semibold text-black/60 dark:text-white/60 tracking-wider uppercase mt-4 md:mt-0">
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
            {/* Project Number */}
            <div className="lg:col-span-1 font-mono text-base md:text-lg font-extrabold text-accent pt-1 md:pt-2">
              {project.num}
            </div>

            {/* Project Title */}
            <div className="lg:col-span-5">
              <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-black dark:text-white uppercase leading-none">
                {project.title}
              </h3>
              <span className="inline-block font-mono text-xs md:text-sm font-semibold tracking-wider text-black/60 dark:text-white/60 uppercase mt-3">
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
                <div className="absolute bottom-2 right-2 bg-black/80 text-white font-mono text-xs font-semibold px-2.5 py-1 uppercase tracking-widest">
                  TAP FOR CASE STUDY
                </div>
              </div>
            </div>

            {/* Project Description */}
            <div className="lg:col-span-4 font-sans text-sm md:text-base text-black/80 dark:text-white/80 leading-relaxed font-normal pt-1">
              {project.description}
            </div>

            {/* Project Tags & CTA */}
            <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between h-full space-y-4 lg:space-y-0 pt-1">
              <div className="flex flex-wrap gap-2 justify-start lg:justify-end">
                {project.tags.map((tag, tIndex) => (
                  <span
                    key={tIndex}
                    className="px-2.5 py-1 border border-black/20 dark:border-white/20 text-xs font-mono font-semibold text-black/80 dark:text-white/80 uppercase bg-transparent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveProject(project);
                }}
                className="flex items-center text-accent text-sm font-mono uppercase font-bold tracking-widest mt-4 hover:underline cursor-pointer"
                data-cursor="view"
              >
                CASE STUDY <ArrowUpRight size={16} className="ml-1.5" />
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 w-full h-full bg-white/95 dark:bg-black/95 backdrop-blur-md z-[100] overflow-y-auto px-6 py-12 md:px-12 flex items-center justify-center cursor-pointer"
            onClick={() => setActiveProject(null)}
          >
            {/* Grid line background overlay inside modal */}
            <div className="fixed inset-0 pointer-events-none grid-hairlines opacity-10 z-0" />

            {/* Sticky / Fixed Close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveProject(null);
              }}
              className="fixed top-6 right-6 z-[110] p-3.5 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-mono text-sm uppercase font-bold tracking-widest hover:bg-accent hover:border-accent hover:text-white transition-all flex items-center justify-center shadow-2xl cursor-pointer"
              data-cursor="view"
              aria-label="Close Case Study"
            >
              <X size={18} className="mr-2" /> CLOSE [ESC]
            </button>

            {/* Modal Content Box */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 p-6 md:p-10 border border-black/15 dark:border-white/15 bg-white dark:bg-neutral-950 shadow-2xl rounded-sm cursor-default"
            >
              {/* Left Column: Typography Layout & details */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div>
                  <span className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase">
                    PROJECT {activeProject.num} / {activeProject.category}
                  </span>
                  <h3 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tightest leading-none text-black dark:text-white mt-3">
                    {activeProject.title}
                  </h3>
                </div>
                <p className="font-sans text-base md:text-lg text-black/85 dark:text-white/85 font-normal leading-relaxed">
                  {activeProject.description}
                </p>

                {/* Swiss Grid Info Table */}
                <div className="border-t border-b border-black/10 dark:border-white/10 py-5 space-y-4">
                  <div className="grid grid-cols-3 font-mono text-xs md:text-sm tracking-wider text-black/65 dark:text-white/65">
                    <span>ROLE</span>
                    <span className="col-span-2 text-black dark:text-white font-bold uppercase text-sm md:text-base">
                      {activeProject.role || 'Full-Stack Developer'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 font-mono text-xs md:text-sm tracking-wider text-black/65 dark:text-white/65">
                    <span>TIMELINE</span>
                    <span className="col-span-2 text-black dark:text-white font-bold uppercase text-sm md:text-base">
                      {activeProject.timeline || 'Completed'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 font-mono text-xs md:text-sm tracking-wider text-black/65 dark:text-white/65">
                    <span>TECHNOLOGIES</span>
                    <span className="col-span-2 text-black dark:text-white font-bold flex flex-wrap gap-2 mt-1">
                      {activeProject.tags.map((tag, i) => (
                        <span key={i} className="px-2.5 py-1 border border-black/20 dark:border-white/20 text-xs font-mono font-semibold uppercase">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-4 pt-2">
                  <a
                    href={activeProject.liveUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-accent text-white font-mono text-sm uppercase tracking-widest font-bold hover:bg-accent-hover transition-colors inline-flex items-center"
                  >
                    LIVE DEMO <ArrowUpRight size={16} className="ml-1.5" />
                  </a>
                  <a
                    href={activeProject.githubUrl || 'https://github.com/Vinay-1105'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 border border-black dark:border-white text-black dark:text-white font-mono text-sm uppercase tracking-widest font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors inline-flex items-center"
                  >
                    SOURCE CODE <ArrowUpRight size={16} className="ml-1.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Full Mockup Image Display */}
              <div className="lg:col-span-6 border border-black/10 dark:border-white/10 overflow-hidden shadow-2xl relative">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-auto object-cover grayscale contrast-115 hover:grayscale-0 transition-all duration-700"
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

