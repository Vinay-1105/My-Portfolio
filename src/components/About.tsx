import React from 'react';
import { motion } from 'framer-motion';
import { Tilt } from './Tilt';

export const About: React.FC = () => {
  const cardData = [
    { title: 'LOCATION', value: 'Pune, Maharashtra', desc: 'Available to work remotely or hybrid.' },
    { title: 'EDUCATION', value: 'B.Tech - CSE (Cloud Computing & Automation)', desc: 'Focusing on Computer Science and human-computer interaction.' },
    { title: 'CORE FOCUS', value: 'Cloud Computing & Full Stack Development', desc: 'Building reliable, end-to-end applications.' },
    { title: 'LONG-TERM GOAL', value: 'Aspiring to be a Cloud Engineer', desc: 'Building robust, scalable infrastructure on AWS' },
  ];

  return (
    <section
      id="about"
      className="relative py-16 md:py-24 w-full px-6 md:px-12 lg:px-16 hairline-b scroll-mt-24 bg-white dark:bg-black"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Column: Numbered Header */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase mb-4">
              02 / ABOUT ME
            </div>
            <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tightest leading-none text-black dark:text-white">
              THE<br />ESSENCE
            </h2>
          </div>
          <div className="hidden lg:block font-mono text-xs font-semibold text-black/60 dark:text-white/60 tracking-widest mt-8 uppercase">
            FULL-STACK & CLOUD ARCHITECTURE
          </div>
        </div>

        {/* Right Column: Bio Paragraphs, Info Cards & Fill Quote */}
        <div className="lg:col-span-8 flex flex-col space-y-12 md:space-y-16">
          {/* Bio Text */}
          <div className="space-y-6 md:space-y-8 font-sans text-xl md:text-2xl font-normal text-black/85 dark:text-white/85 leading-relaxed">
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
              className="text-base md:text-lg text-black/75 dark:text-white/75"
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
                className="p-6 md:p-8 border-r border-b border-black/10 dark:border-white/10 flex flex-col justify-between min-h-[180px] bg-neutral-50/50 dark:bg-neutral-900/10 cursor-pointer"
              >
                <div>
                  <span className="font-mono text-xs md:text-sm font-extrabold tracking-widest text-accent uppercase">
                    {card.title}
                  </span>
                  <h3 className="font-display text-xl font-bold text-black dark:text-white tracking-wide mt-2">
                    {card.value}
                  </h3>
                </div>
                <p className="font-sans text-xs md:text-sm text-black/75 dark:text-white/75 leading-relaxed mt-4 font-normal">
                  {card.desc}
                </p>
              </Tilt>
            ))}
          </div>

          {/* Decorative Bottom Quote / Layout Grid Marker to fill space */}
          <div className="pt-8 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <blockquote className="font-mono text-xs md:text-sm text-black/70 dark:text-white/70 max-w-md italic uppercase font-medium">
              "Simple things should be simple, complex things should be possible." — Alan Kay
            </blockquote>
            <div className="font-mono text-xs text-accent font-extrabold tracking-widest uppercase">
              SOFTWARE ARCHITECTURE // AWS CLOUD
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
