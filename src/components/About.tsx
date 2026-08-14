import React from 'react';
import { motion } from 'framer-motion';
import { Tilt } from './Tilt';

export const About: React.FC = () => {
  const cardData = [
    { title: 'LOCATION', value: 'Pune, Maharashtra', desc: 'Available to work remotely or hybrid.' },
    { title: 'EDUCATION', value: 'B.Tech - CSE (Cloud Computing & Automation)', desc: 'Focusing on Computer Science and human-computer interaction.' },
    { title: 'CORE FOCUS', value: 'Cloud Computing & Full Stack Development', desc: 'Engineering pixel-perfect components with rich micro-animations.' },
    { title: 'LONG-TERM GOAL', value: 'Aspiring to be a Cloud Engineer', desc: 'Building robust, scalable infrastructure on AWS' },
  ];

  return (
    <section
      id="about"
      className="relative py-16 md:py-24 w-full px-6 md:px-12 hairline-b scroll-mt-24 bg-white dark:bg-black"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Column: Numbered Header */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs font-bold text-accent tracking-widest uppercase mb-4">
              02 / ABOUT ME
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tightest leading-none text-black dark:text-white">
              THE<br />ESSENCE
            </h2>
          </div>
          <div className="hidden lg:block font-mono text-[10px] text-black/45 dark:text-white/45 tracking-widest mt-8 uppercase">
            SWISS DESIGN / LESS IS MORE
          </div>
        </div>

        {/* Right Column: Bio Paragraphs, Info Cards & Fill Quote */}
        <div className="lg:col-span-8 flex flex-col space-y-12 md:space-y-16">
          {/* Bio Text */}
          <div className="space-y-6 md:space-y-8 font-sans text-lg md:text-xl font-light text-black/80 dark:text-white/80 leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8 }}
            >
              I am a final-year Computer Science student specializing in Cloud Computing and Automation, passionate about building scalable, production-ready systems on AWS.
              My journey into tech started with simple curiosity: how do complex systems actually work under the hood? Diving deep into that question turned curiosity into a passion for full-stack engineering and cloud architecture.
              My core tech stack is Full Stack Development, Cloud Computing, Java, Python, SQL.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-base md:text-lg text-black/60 dark:text-white/60"
            >
              Recently, I had the opportunity to work as a Software Development Intern at Dragonfruit AI, where I contributed to application features, debugged issues and also worked along with the team on practical application problems.
              Alongside my industry experience, I have demonstrated strong problem-solving skills in competitive environments, securing 1st place in the Android Club's Hackathon and 3rd place at IIT Indore for developing a facial recognition system.
            </motion.p>
          </div>

          {/* Info Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-black/10 dark:border-white/10">
            {cardData.map((card, index) => (
              <Tilt
                key={index}
                className="p-6 border-r border-b border-black/10 dark:border-white/10 flex flex-col justify-between min-h-[160px] bg-neutral-50/50 dark:bg-neutral-900/10 cursor-pointer"
              >
                <div>
                  <span className="font-mono text-[9px] font-bold tracking-widest text-accent uppercase">
                    {card.title}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-black dark:text-white tracking-wide mt-2">
                    {card.value}
                  </h3>
                </div>
                <p className="font-sans text-xs text-black/65 dark:text-white/65 leading-relaxed mt-4">
                  {card.desc}
                </p>
              </Tilt>
            ))}
          </div>

          {/* Decorative Bottom Quote / Layout Grid Marker to fill space */}
          <div className="pt-8 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <blockquote className="font-mono text-[10px] text-black/55 dark:text-white/55 max-w-md italic uppercase">
              "Simplify to the point of clarity, but not to the point of emptiness." — Swiss Axiom
            </blockquote>
            <div className="font-mono text-[9px] text-accent font-bold tracking-widest uppercase">
              [ GRID SYSTEM : REF_02A // LAYER_02 ]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
