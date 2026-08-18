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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer to track active section
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle of the viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/85 dark:bg-black/85 backdrop-blur-md ${
          isScrolled ? 'hairline-b py-4' : 'py-6'
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 flex justify-between items-center relative">
          {/* Logo / Initials */}
          <button
            onClick={() => scrollToSection('home')}
            className="font-mono text-xl font-extrabold tracking-widest text-black dark:text-white hover:text-accent transition-colors"
            data-cursor="view"
          >
            V.G.
          </button>

          {/* Desktop Nav Items & Theme Toggle */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative group py-1 flex items-center font-mono text-sm font-bold tracking-wider text-black dark:text-white uppercase transition-colors"
                  data-cursor="view"
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.2 }}
                        className="text-accent mr-1 font-sans text-xs font-bold"
                      >
                        →
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span
                    className={`mr-1.5 text-[9px] font-bold ${
                      isActive ? 'text-accent' : 'text-black/35 dark:text-white/35'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>

                  {/* Underline on Hover / Active */}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              );
            })}

            {/* Minimal Typographic Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-4 px-3 py-1 border border-black/10 dark:border-white/10 font-mono text-[10px] font-bold tracking-widest text-black dark:text-white hover:bg-accent hover:text-white hover:border-accent dark:hover:bg-accent dark:hover:text-white dark:hover:border-accent transition-all duration-300 flex items-center space-x-1.5"
              aria-label="Toggle dark/light mode"
              data-cursor="view"
            >
              {theme === 'light' ? (
                <>
                  <Moon size={10} /> <span>[DARK]</span>
                </>
              ) : (
                <>
                  <Sun size={10} /> <span>[LIGHT]</span>
                </>
              )}
            </button>

            {/* Resume Direct Link */}
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 px-3 py-1 bg-accent text-white font-mono text-[10px] font-bold tracking-widest uppercase hover:bg-accent-hover transition-all duration-300 flex items-center space-x-1"
              data-cursor="view"
            >
              <span>RESUME</span> <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Animated Orange Swoosh Arrow (Top-Right Nav Area Accent - display on extra large screens) */}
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
                strokeWidth="1.8"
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
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 border border-black/10 dark:border-white/10 text-black dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-black dark:text-white hover:text-accent transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-full bg-white dark:bg-black z-40 flex flex-col justify-between px-6 py-8 md:px-12 md:py-12 overflow-y-auto"
          >
            {/* Top Row matching navbar layout */}
            <div className="flex justify-between items-center py-6">
              <span className="font-mono text-lg font-bold tracking-widest">V.G.</span>
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleTheme}
                  className="px-3 py-1 border border-black/10 dark:border-white/10 font-mono text-[10px] font-bold tracking-widest text-black dark:text-white hover:bg-accent hover:text-white transition-all duration-300"
                >
                  {theme === 'light' ? 'DARK_MODE' : 'LIGHT_MODE'}
                </button>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-black dark:text-white hover:text-accent transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col space-y-6 my-auto">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    className="overflow-hidden"
                  >
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="group flex items-baseline text-left font-display text-5xl sm:text-6xl font-bold tracking-tighter uppercase text-black dark:text-white"
                    >
                      <span className="font-mono text-sm mr-4 text-accent">{item.num}</span>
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

            {/* Mobile Footer Area */}
            <div className="hairline-t pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center font-mono text-[10px] uppercase text-black/50 dark:text-white/50 tracking-wider">
              <div>© 2026 [YOUR NAME] — ALL RIGHTS RESERVED</div>
              <div className="mt-2 sm:mt-0">SWISS EDITORIAL STYLE V1.0</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
