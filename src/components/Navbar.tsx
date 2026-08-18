import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import resumePdf from '../assets/Vinay_Resume_3.pdf';

interface NavItem {
  label: string;
  id: string;
  num: string;
}

const navItems: NavItem[] = [
  { label: 'Home', id: 'home', num: '01' },
  { label: 'About', id: 'about', num: '02' },
  { label: 'Skills', id: 'skills', num: '03' },
  { label: 'Projects', id: 'projects', num: '04' },
  { label: 'Certifications', id: 'certifications', num: '05' },
  { label: 'Connect', id: 'connect', num: '06' },
];

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Dynamic Section Highlighting based on scroll position
      const sections = navItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background body scroll when mobile drawer is active
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Sticky Header Navbar Container */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-white/90 dark:bg-[#08080A]/90 backdrop-blur-xl border-b border-black/10 dark:border-white/10 shadow-sm'
            : 'py-5 bg-white/70 dark:bg-[#08080A]/70 backdrop-blur-md'
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 flex justify-between items-center relative">
          {/* Logo / Initials */}
          <button
            onClick={() => scrollToSection('home')}
            className="font-mono text-2xl md:text-3xl font-black tracking-wider text-black dark:text-white hover:text-accent dark:hover:text-accent transition-colors flex items-center space-x-1"
            data-cursor="view"
          >
            <span>V.G.</span>
            <span className="w-2 h-2 rounded-full bg-accent inline-block ml-0.5 animate-pulse" />
          </button>

          {/* Desktop Nav Items & Action Controls */}
          <div className="hidden lg:flex items-center space-x-7 xl:space-x-9">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative group py-1.5 flex items-center font-mono text-base font-bold tracking-wider text-black/90 dark:text-white/90 uppercase transition-colors hover:text-accent dark:hover:text-accent"
                  data-cursor="view"
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.2 }}
                        className="text-accent mr-1.5 font-sans text-sm font-extrabold"
                      >
                        →
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span
                    className={`mr-2 text-xs font-mono font-bold ${
                      isActive ? 'text-accent' : 'text-black/40 dark:text-white/40 group-hover:text-accent/80'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className={isActive ? 'text-accent font-extrabold' : ''}>{item.label}</span>

                  {/* Underline on Hover / Active */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              );
            })}

            {/* Enhanced Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-2 px-3.5 py-1.5 rounded-full border border-black/15 dark:border-white/15 font-mono text-xs font-bold tracking-wider text-black dark:text-white hover:bg-accent hover:text-white hover:border-accent dark:hover:bg-accent dark:hover:text-white dark:hover:border-accent transition-all duration-300 flex items-center space-x-2 shadow-sm"
              aria-label="Toggle dark/light mode"
              data-cursor="view"
            >
              {theme === 'light' ? (
                <>
                  <Moon size={14} className="text-black group-hover:text-white" />
                  <span>DARK</span>
                </>
              ) : (
                <>
                  <Sun size={14} className="text-amber-400 group-hover:text-white" />
                  <span>LIGHT</span>
                </>
              )}
            </button>

            {/* Resume Button */}
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 px-4 py-1.5 bg-accent text-white rounded-full font-mono text-xs font-bold tracking-wider uppercase hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-1.5 shadow-md shadow-accent/20"
              data-cursor="view"
            >
              <span>RESUME</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Animated Accent SVG Arrow on Desktop */}
          <div className="hidden xl:block absolute -right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-80">
            <svg
              width="45"
              height="20"
              viewBox="0 0 45 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M2 18C12 14 26 6 42 2M42 2L32 3M42 2L39 12"
                stroke="#FF5A00"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
              />
            </svg>
          </div>

          {/* Hamburger / Menu toggle (Mobile only) */}
          <div className="lg:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-black/15 dark:border-white/15 text-black dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-black dark:text-white hover:text-accent transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Takeover Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-full bg-white dark:bg-[#08080A] z-40 flex flex-col justify-between px-6 py-8 md:px-12 md:py-12 overflow-y-auto"
          >
            {/* Top Row matching navbar layout */}
            <div className="flex justify-between items-center py-4">
              <span className="font-mono text-2xl font-black tracking-widest text-black dark:text-white">
                V.G.<span className="text-accent">.</span>
              </span>
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleTheme}
                  className="px-4 py-2 rounded-full border border-black/15 dark:border-white/15 font-mono text-xs font-bold tracking-widest text-black dark:text-white hover:bg-accent hover:text-white transition-all duration-300 flex items-center space-x-2"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon size={14} /> <span>DARK MODE</span>
                    </>
                  ) : (
                    <>
                      <Sun size={14} /> <span>LIGHT MODE</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-black dark:text-white hover:text-accent transition-colors"
                >
                  <X size={28} />
                </button>
              </div>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col space-y-6 my-auto py-8">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="group flex items-baseline text-left font-display text-4xl sm:text-6xl font-bold tracking-tight uppercase text-black dark:text-white transition-colors"
                    >
                      <span className="font-mono text-base font-bold mr-4 text-accent">
                        {item.num}
                      </span>
                      <span className="relative">
                        {item.label}
                        <span
                          className={`absolute bottom-1 left-0 h-[3px] bg-accent transition-all duration-300 ${
                            isActive ? 'w-full' : 'w-0 group-hover:w-full'
                          }`}
                        />
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Footer Area & Resume Link */}
            <div className="border-t border-black/10 dark:border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-accent text-white rounded-full font-mono text-sm font-bold tracking-wider uppercase text-center flex items-center justify-center space-x-2"
              >
                <span>DOWNLOAD RESUME</span>
                <ArrowUpRight size={16} />
              </a>

              <div className="font-mono text-xs uppercase text-black/50 dark:text-white/50 tracking-wider">
                © 2026 VINAY GURJAR — ALL RIGHTS RESERVED
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
