import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Connect from './components/Connect';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Check local storage or system preference
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
      if (savedTheme) return savedTheme;

      const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return systemPreference ? 'dark' : 'light';
    }
    return 'light';
  });

  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('hasSeenIntro');
    }
    return true;
  });
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  // Lock body scroll during page load loader
  useEffect(() => {
    if (showLoader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showLoader]);

  // Loader counter simulation
  useEffect(() => {
    if (!showLoader) return;

    const end = 100;
    const duration = 1200; // 1.2 seconds for intro
    const startTime = performance.now();

    const animateLoader = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(progress * end);
      setCounter(current);

      if (progress < 1) {
        requestAnimationFrame(animateLoader);
      } else {
        setTimeout(() => {
          setShowLoader(false);
          sessionStorage.setItem('hasSeenIntro', 'true');
        }, 200);
      }
    };

    requestAnimationFrame(animateLoader);
  }, [showLoader]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#08080A] text-black dark:text-white transition-colors duration-300 relative select-none bg-grain">
      {/* Intro Page-Load Loader */}
      <AnimatePresence>
        {showLoader && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-full bg-black z-[9999] flex flex-col justify-between p-8 md:p-12 text-white font-mono"
          >
            {/* Loader top metadata */}
            <div className="flex justify-between items-center text-[9px] tracking-widest uppercase text-white/50">
              <span>VINAY GORE // PORTFOLIO 2026</span>
              <span>INITIALIZING MODULES...</span>
            </div>
            {/* Loader center counter */}
            <div className="my-auto text-left">
              <div className="text-[14vw] sm:text-[12vw] font-bold tracking-tightest leading-none text-accent">
                {counter.toString().padStart(3, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-widest mt-4 max-w-sm text-white/50 leading-relaxed">
                FULL STACK & CLOUD SYSTEMS ACTIVE
              </div>
            </div>
            {/* Loader bottom metadata */}
            <div className="flex justify-between items-end text-[9px] tracking-widest uppercase border-t border-white/10 pt-6 text-white/50">
              <span>© 2026</span>
              <span>VINAY GORE PORTFOLIO</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Cursor follower */}
      <CustomCursor />

      {/* Global Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Structural Container with wide layout guidelines */}
      <main className="w-full max-w-[1680px] mx-auto border-l border-r border-black/10 dark:border-white/10 relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Connect />
      </main>
    </div>
  );
};

export default App;
