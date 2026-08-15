import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
import { Magnetic } from './Magnetic';

interface SocialLink {
  name: string;
  url: string;
}

const socialLinks: SocialLink[] = [
  { name: 'GITHUB', url: 'https://github.com/Vinay-1105' },
  { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/vinay-gore-b2832328a/' },
  { name: 'LEETCODE', url: 'https://leetcode.com/u/Vinay_1112/' },
  { name: 'INSTAGRAM', url: 'https://www.instagram.com/vinaygore_/' },
];

export const Connect: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'vinaygore511@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="connect"
      className="relative py-20 md:py-28 w-full px-6 md:px-12 flex flex-col justify-between min-h-[90vh] scroll-mt-24 bg-white dark:bg-black overflow-hidden"
    >
      {/* Structural grid line overlay */}
      <div className="absolute inset-0 pointer-events-none grid-hairlines opacity-10" />

      {/* Coordinate Watermark Overlay */}
      <div className="absolute right-6 bottom-32 watermark-text opacity-[0.03] dark:opacity-[0.02] text-[7vw] font-mono select-none pointer-events-none z-0">
        18°31'N 73°51'E
      </div>

      {/* Main Closing Section */}
      <div className="my-auto relative z-10 text-left space-y-8">
        <div className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase">
          06 / CONNECT
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-[9rem] font-black tracking-tightest leading-[0.88] text-black dark:text-white uppercase select-none"
        >
          LET'S BUILD<br />SOMETHING.
        </motion.h2>

        {/* Email Highlight Banner */}
        <div className="pt-4 pb-2 max-w-3xl">
          <div className="p-6 md:p-8 border border-black/15 dark:border-white/15 bg-neutral-50/80 dark:bg-neutral-900/40 backdrop-blur-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1">
              <span className="font-mono text-xs font-bold text-accent tracking-widest uppercase flex items-center">
                <Mail size={14} className="mr-1.5" /> DIRECT EMAIL
              </span>
              <div className="font-mono text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-black dark:text-white">
                {email}
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                onClick={handleCopyEmail}
                className="flex-1 sm:flex-none px-5 py-3.5 border border-black dark:border-white text-black dark:text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all flex items-center justify-center cursor-pointer"
                data-cursor="view"
              >
                {copied ? (
                  <>
                    <Check size={16} className="mr-1.5 text-emerald-500" /> COPIED!
                  </>
                ) : (
                  <>
                    <Copy size={16} className="mr-1.5" /> COPY EMAIL
                  </>
                )}
              </button>

              <Magnetic>
                <a
                  href={`mailto:${email}`}
                  className="px-6 py-3.5 bg-accent text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-accent-hover transition-all flex items-center justify-center cursor-pointer"
                  data-cursor="view"
                >
                  SEND <ArrowUpRight size={16} className="ml-1" />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="mt-3 font-mono text-xs text-black/60 dark:text-white/60 font-medium tracking-wider">
          </div>
        </div>
      </div>

      {/* Social Links & Footer Row */}
      <div className="mt-16 relative z-10 w-full">
        {/* Social Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-black/10 dark:border-white/10 bg-transparent">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative py-8 border-b md:border-b-0 border-black/10 dark:border-white/10 flex flex-col items-center justify-center font-mono text-sm md:text-base font-bold tracking-widest text-black dark:text-white overflow-hidden transition-all duration-300 hover:-translate-y-1 bg-transparent border-r odd:border-r even:border-r-0 md:even:border-r md:last:border-r-0"
              data-cursor="view"
            >
              {/* Background Orange Slide-up Fill */}
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[0.16,1,0.3,1] -z-10" />

              <div className="flex items-center space-x-2 group-hover:text-white transition-colors duration-300">
                <span>{social.name}</span>
                <ArrowUpRight size={16} className="transform transition-transform duration-300 group-hover:rotate-45 group-hover:text-white" />
              </div>
            </a>
          ))}
        </div>

        {/* Footer info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center font-mono text-xs md:text-sm uppercase text-black/60 dark:text-white/60 tracking-wider space-y-4 md:space-y-0 pt-10 border-t border-black/10 dark:border-white/10 mt-8">
          <div className="font-semibold">
            © 2026 Vinay Gore — ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center space-x-8 font-semibold">
            <span>SWISS EDITORIAL FRAMEWORK</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-accent transition-colors font-bold flex items-center cursor-pointer"
              data-cursor="view"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Connect;

