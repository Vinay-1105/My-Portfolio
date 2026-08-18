import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Clock } from 'lucide-react';

import editorialImg from '../assets/project_editorial_mockup.png';
import nanoBananaImg from '../assets/project_nano_banana.jpg';
import potatoDiseaseImg from '../assets/project_potato_disease.jpg';
import vendygoImg from '../assets/project_vendygo.png';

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
  isWip?: boolean;
  status?: string;
}

export const projectsData: Project[] = [
  {
    num: '01',
    title: 'ExigentCX',
    category: 'Full Stack Web Application',
    description: 'ExigentCX is a two-sided marketplace that connects companies with fractional CXOs (part-time C-suite executives, like a fractional CFO or CTO), so businesses that do not need or cannot afford a full-time executive can still access that expertise.',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind'],
    image: editorialImg,
    role: 'Full-Stack Engineer',
    timeline: '2026',
    githubUrl: 'https://github.com/Vinay-1105',
    liveUrl: 'https://cxo-ten.vercel.app/',
    isWip: false,
    status: 'DEPLOYED & LIVE',
  },
  {
    num: '02',
    title: 'Nano-Banana',
    category: 'Interactive Web Experience / Next.js Scrollytelling',
    description: 'Nano-Banana is an interactive scrollytelling web experience for a premium cold-pressed juice brand. Features high-res frame-by-frame HTML5 Canvas bottle animations, dynamic flavor-matched color themes, and Framer Motion transitions as users scroll.',
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Canvas'],
    image: nanoBananaImg,
    role: 'Frontend & UI Developer',
    timeline: '2025',
    githubUrl: 'https://github.com/Vinay-1105',
    liveUrl: 'https://nano-banana-lac.vercel.app/',
    isWip: false,
    status: 'DEPLOYED & LIVE',
  },
  {
    num: '03',
    title: 'Potato Disease Classification',
    category: 'Convolution Neural Network (CNN), Deep Learning',
    description: 'Built and trained a CNN model in a 5-member team to classify potato leaf images as Healthy, Early Blight, or Late Blight, achieving 90.94% validation accuracy on the PlantVillage dataset.',
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Streamlit'],
    image: potatoDiseaseImg,
    role: 'ML / Deep Learning Engineer',
    timeline: '2025',
    githubUrl: 'https://github.com/Vinay-1105',
    liveUrl: 'https://potato-plant-disease-classification-model-using-cnn-crzcpqpdew.streamlit.app/',
    isWip: false,
    status: 'DEPLOYED & LIVE',
  },
  {
    num: '04',
    title: 'VendyGo',
    category: 'Full-Stack Web Application',
    description: 'VendyGo — Join India’s most advanced vendor ecosystem. Trade surplus inventory, participate in cooperative buying, and connect with thousands of verified vendors across the country.',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    image: vendygoImg,
    role: 'Lead Full-Stack Engineer',
    timeline: '2026 — IN DEVELOPMENT',
    isWip: true,
    status: 'WORK IN PROGRESS',
    githubUrl: 'https://github.com/Vinay-1105',
  },
];

export const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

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

  return (
    <section
      id="projects"
      className="relative py-16 md:py-24 w-full px-6 md:px-12 lg:px-16 hairline-b overflow-visible scroll-mt-24 bg-white dark:bg-black"
    >
      {/* Grid line background overlay */}
      <div className="absolute inset-0 pointer-events-none grid-hairlines opacity-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 relative z-10">
        <div>
          <div className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase mb-4">
            04 / PROJECTS
          </div>
          <h2 className="font-display text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tightest leading-none text-black dark:text-white">
            MY<br />WORKS
          </h2>
        </div>
        <div className="font-mono text-xs font-semibold text-black/60 dark:text-white/60 tracking-wider uppercase mt-4 md:mt-0">
          SELECT PROJECT FOR CASE STUDY
        </div>
      </div>

      {/* Projects List Container */}
      <div className="relative border-t border-black/10 dark:border-white/10 z-10">
        {projectsData.map((project, index) => (
          <div
            key={index}
            onClick={() => setActiveProject(project)}
            className="project-row border-b border-black/10 dark:border-white/10 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-500 relative select-none hover:bg-neutral-100/40 dark:hover:bg-neutral-900/30 cursor-pointer group"
          >
            {/* Project Number */}
            <div className="lg:col-span-1 font-mono text-base md:text-lg font-extrabold text-accent">
              {project.num}
            </div>

            {/* Project Title & Category */}
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center space-x-3">
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black dark:text-white uppercase leading-tight group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs md:text-sm font-semibold tracking-wider text-black/60 dark:text-white/60 uppercase">
                  {project.category}
                </span>
                {project.isWip && (
                  <span className="px-2 py-0.5 bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-mono text-[10px] font-bold tracking-wider uppercase rounded-xs inline-flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    <span>WORK IN PROGRESS</span>
                  </span>
                )}
              </div>
            </div>

            {/* Sleek Browser Window Frame Mockup Preview */}
            <div className="lg:col-span-4 w-full overflow-hidden rounded-lg border border-black/20 dark:border-white/20 shadow-md group-hover:shadow-2xl group-hover:border-accent/40 transition-all duration-500 bg-neutral-900 flex flex-col">
              {/* Browser Header Bar */}
              <div className="bg-neutral-900 border-b border-white/10 px-3 py-2 flex items-center justify-between">
                {/* Window Control Dots */}
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                {/* URL / Address Pill */}
                <div className="bg-neutral-800/90 text-white/70 font-mono text-[9px] px-3 py-0.5 rounded-full truncate max-w-[190px] text-center border border-white/5 flex items-center justify-center space-x-1.5">
                  {project.isWip ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      <span>vendygo.dev [WIP]</span>
                    </>
                  ) : (
                    <span>{project.liveUrl ? project.liveUrl.replace('https://', '').replace('/', '') : 'vinaygore.dev'}</span>
                  )}
                </div>
                <div className="w-6" />
              </div>

              {/* Browser Screen Canvas */}
              <div className="relative h-36 sm:h-40 overflow-hidden bg-neutral-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
                {project.isWip ? (
                  <div className="absolute bottom-2 right-2 bg-amber-500 text-black font-mono text-[9px] font-extrabold px-2 py-0.5 uppercase tracking-widest rounded-xs shadow-md flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping inline-block" />
                    <span>WORK IN PROGRESS</span>
                  </div>
                ) : (
                  <div className="absolute bottom-2 right-2 bg-accent text-white font-mono text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest rounded-xs shadow-md">
                    LIVE WEB APP
                  </div>
                )}
              </div>
            </div>

            {/* Project Description, Tags & CTA */}
            <div className="lg:col-span-3 flex flex-col justify-between h-full space-y-4">
              <p className="font-sans text-sm md:text-base text-black/80 dark:text-white/80 leading-relaxed font-normal">
                {project.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900/80 border border-black/10 dark:border-white/10 text-xs font-mono font-semibold text-black/85 dark:text-white/85 uppercase rounded-sm"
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
                  className="flex items-center text-accent text-sm font-mono uppercase font-bold tracking-widest hover:underline cursor-pointer group-hover:translate-x-1 transition-transform"
                  data-cursor="view"
                >
                  CASE STUDY <ArrowUpRight size={16} className="ml-1.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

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

            {/* Fixed Close button */}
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
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase">
                      PROJECT {activeProject.num} / {activeProject.category}
                    </span>
                  </div>
                  <h3 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tightest leading-none text-black dark:text-white mt-1">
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
                    <span>STATUS</span>
                    <span className="col-span-2 font-bold uppercase text-sm md:text-base">
                      {activeProject.isWip ? (
                        <span className="text-amber-500 font-extrabold flex items-center space-x-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse inline-block" />
                          <span>IN ACTIVE DEVELOPMENT</span>
                        </span>
                      ) : (
                        <span className="text-emerald-500 font-extrabold">DEPLOYED & LIVE</span>
                      )}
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

                <div className="flex flex-wrap gap-4 pt-2">
                  {activeProject.isWip || !activeProject.liveUrl ? (
                    <div className="px-5 py-3.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-mono text-xs md:text-sm uppercase tracking-widest font-extrabold flex items-center space-x-2 rounded-xs">
                      <Clock size={16} className="animate-spin text-amber-500" style={{ animationDuration: '4s' }} />
                      <span>IN DEVELOPMENT — LIVE DEMO COMING SOON</span>
                    </div>
                  ) : (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-accent text-white font-mono text-sm uppercase tracking-widest font-bold hover:bg-accent-hover transition-colors inline-flex items-center"
                    >
                      LIVE DEMO <ArrowUpRight size={16} className="ml-1.5" />
                    </a>
                  )}

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 border border-black dark:border-white text-black dark:text-white font-mono text-sm uppercase tracking-widest font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors inline-flex items-center"
                    >
                      SOURCE CODE <ArrowUpRight size={16} className="ml-1.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Sleek Browser Frame Window Display */}
              <div className="lg:col-span-6 border border-black/20 dark:border-white/20 rounded-lg overflow-hidden shadow-2xl bg-neutral-900 flex flex-col">
                {/* Browser Header Bar */}
                <div className="bg-neutral-900 border-b border-white/10 px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="bg-neutral-800 text-white/80 font-mono text-xs px-4 py-1 rounded-full truncate max-w-[240px] text-center border border-white/10 flex items-center justify-center space-x-1.5">
                    {activeProject.isWip ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                        <span>vendygo.dev [WIP]</span>
                      </>
                    ) : (
                      <span>{activeProject.liveUrl || 'https://vinaygore.dev'}</span>
                    )}
                  </div>
                  <div className="w-8" />
                </div>
                {/* Screen View */}
                <div className="relative overflow-hidden bg-neutral-950">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-auto object-cover grayscale contrast-115 hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                  />
                  {activeProject.isWip && (
                    <div className="absolute top-3 right-3 bg-amber-500 text-black font-mono text-xs font-extrabold px-3 py-1 uppercase tracking-widest shadow-lg flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-black animate-ping inline-block" />
                      <span>WORK IN PROGRESS</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
