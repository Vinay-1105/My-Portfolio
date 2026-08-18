import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from './Magnetic';
import heroImg from '../assets/hero.png';
import resumePdf from '../assets/Vinay_Resume_3.pdf';

const YEARS_ACTIVE = 2;
const COMPLETED_PROJECTS = 6;

const CountUp: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = '' }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [isInView, count, value]);

  useEffect(() => {
    return rounded.on('change', (v) => setDisplayValue(v.toString()));
  }, [rounded]);

  return <span ref={ref}>{displayValue}{suffix}</span>;
};

const ROLES = ['FULL-STACK ENGINEER', 'CLOUD ARCHITECT', 'ML DEVELOPER'];
const TYPING_SPEED = 100;
const DELETING_SPEED = 50;
const PAUSE_DURATION = 1500;

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect loop
  useEffect(() => {
    let timer: any;
    const activeRole = ROLES[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) => activeRole.slice(0, prev.length + 1));
      }, TYPING_SPEED);
    }

    if (!isDeleting && currentText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  const nameLetters = Array.from("HI, I'M VINAY GORE");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letterVariants = {
    hidden: { y: '100%' },
    visible: {
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-24 md:pt-32 flex flex-col justify-between overflow-hidden scroll-mt-24"
    >
      {/* Structural Hairlines Overlay */}
      <div className="absolute inset-0 pointer-events-none grid-hairlines opacity-30 z-0" />

      {/* Background Radial Glow Aura */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-accent/10 dark:bg-accent/15 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top Banner Row */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-6 hairline-b">
        <div className="flex items-center bg-accent text-white px-3.5 py-1.5 font-mono text-xs md:text-sm font-bold tracking-widest uppercase">
          <span className="flex h-2.5 w-2.5 relative mr-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          AVAILABLE FOR PROJECTS
        </div>
        <div className="font-mono text-xs md:text-sm font-bold tracking-widest text-black/75 dark:text-white/75 uppercase typewriter-cursor whitespace-normal break-words max-w-full sm:max-w-[50%] text-left sm:text-right">
          ROLE: {currentText}
        </div>
      </div>

      {/* Main Massive Title Area */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 py-12 md:py-16 flex-grow flex items-center">
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full font-display text-[12vw] sm:text-[10vw] lg:text-[9.5rem] xl:text-[10.5rem] font-black tracking-tightest leading-[0.82] text-black dark:text-white uppercase select-none text-left"
        >
          {nameLetters.map((char, index) => (
            <span
              key={index}
              className="inline-block overflow-hidden vertical-align-bottom"
              style={{ paddingBottom: '0.05em' }}
            >
              <motion.span
                variants={letterVariants}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            </span>
          ))}
        </motion.h1>
      </div>

      {/* Asymmetric Bottom Stats & Action Area - Responsive 5-column grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 w-full hairline-t font-sans bg-white dark:bg-black">
        {/* Bio & Actions */}
        <div className="p-6 md:p-8 flex flex-col justify-between space-y-6 md:col-span-3 lg:col-span-2 border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10">
          <p className="text-black/85 dark:text-white/85 text-base sm:text-lg font-normal max-w-md leading-relaxed">
            I’m a software engineer building end-to-end web applications and deploying scalable, automated cloud systems on AWS.
          </p>
          <div className="flex flex-wrap gap-4">
            <Magnetic>
              <button
                onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 bg-accent text-white font-mono text-xs md:text-sm uppercase tracking-wider font-bold transition-all hover:bg-accent-hover active:bg-accent-dark flex items-center cursor-pointer"
                data-cursor="view"
              >
                CONNECT <ArrowUpRight size={16} className="ml-1.5" />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 border border-black dark:border-white text-black dark:text-white font-mono text-xs md:text-sm uppercase tracking-wider font-bold transition-colors hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black cursor-pointer"
                data-cursor="view"
              >
                VIEW PROJECTS
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-black/20 dark:border-white/20 text-black/80 dark:text-white/80 font-mono text-xs md:text-sm uppercase tracking-wider font-bold transition-colors hover:border-accent hover:text-accent cursor-pointer flex items-center"
                data-cursor="view"
              >
                RESUME <ArrowUpRight size={16} className="ml-1" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Profile Photo Container (Asymmetric frame) */}
        <div className="p-6 md:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10 md:col-span-1 lg:col-span-1">
          <div className="relative group w-36 h-40">
            {/* Offset orange shadow border */}
            <div className="absolute inset-0 border border-accent translate-x-2.5 translate-y-2.5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
            {/* Main photo outline */}
            <div className="absolute inset-0 border border-black dark:border-white bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
              <img
                src={heroImg}
                alt="Profile Portrait"
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                loading="eager"
              />
            </div>
            {/* Index detail label */}
            <span className="absolute -top-2.5 -left-2.5 font-mono text-[9px] font-bold bg-accent text-white px-2 py-0.5 tracking-wider">
              PORTRAIT_01
            </span>
          </div>
        </div>

        {/* Statistic Item 1 */}
        <div className="p-6 md:p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10 md:col-span-1 lg:col-span-1">
          <div className="font-mono text-xs uppercase font-bold tracking-widest text-black/60 dark:text-white/60 mb-2">
            01 / YEARS ACTIVE
          </div>
          <div className="font-mono text-4xl md:text-5xl lg:text-6xl font-extrabold text-black dark:text-white">
            <CountUp value={YEARS_ACTIVE} suffix="+" />
          </div>
          <p className="font-sans text-xs text-black/65 dark:text-white/65 mt-2 uppercase tracking-wide leading-relaxed font-medium">
            Designing & developing software systems.
          </p>
        </div>

        {/* Statistic Item 2 */}
        <div className="p-6 md:p-8 flex flex-col justify-center border-black/10 dark:border-white/10 md:col-span-1 lg:col-span-1">
          <div className="font-mono text-xs uppercase font-bold tracking-widest text-black/60 dark:text-white/60 mb-2">
            02 / COMPLETED PROJECTS
          </div>
          <div className="font-mono text-4xl md:text-5xl lg:text-6xl font-extrabold text-black dark:text-white">
            <CountUp value={COMPLETED_PROJECTS} suffix="+" />
          </div>
          <p className="font-sans text-xs text-black/65 dark:text-white/65 mt-2 uppercase tracking-wide leading-relaxed font-medium">
            Delivering clean code & full-stack web applications.
          </p>
        </div>
      </div>

      {/* Bottom Scroll Line */}
      <div className="w-full flex justify-center py-4 bg-white dark:bg-black relative z-10 hairline-t">
        <div className="h-12 w-[1px] bg-black/10 dark:bg-white/10 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 bg-accent"
            animate={{
              y: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
