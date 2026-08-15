import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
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
  return (
    <section
      id="connect"
      className="relative py-16 md:py-24 w-full px-6 md:px-12 flex flex-col justify-between min-h-[85vh] scroll-mt-24 bg-white dark:bg-black overflow-hidden"
    >
      {/* Structural grid line overlay */}
      <div className="absolute inset-0 pointer-events-none grid-hairlines opacity-10" />

      {/* Coordinate Watermark Overlay (Basel, Switzerland coordinates - birthplace of Swiss style) */}
      <div className="absolute right-6 bottom-28 watermark-text opacity-[0.03] dark:opacity-[0.015] text-[7vw] font-mono select-none pointer-events-none z-0">
        47°33'N 7°35'E
      </div>

      {/* Main Closing Section */}
      <div className="my-auto relative z-10 text-left">
        <div className="font-mono text-xs font-bold text-accent tracking-widest uppercase mb-6">
          06 / CONNECT
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl sm:text-8xl md:text-[10rem] font-bold tracking-tightest leading-[0.85] text-black dark:text-white uppercase select-none mb-12"
        >
          LET'S BUILD<br />SOMETHING.
        </motion.h2>

        <div className="flex flex-col sm:flex-row sm:items-center space-y-6 sm:space-y-0 sm:space-x-8">
          <Magnetic>
            <a
              href="mailto:[your.email@domain.com]"
              className="px-10 py-5 bg-accent text-white font-mono text-sm uppercase tracking-widest font-bold transition-all hover:bg-accent-hover active:bg-accent-dark flex items-center justify-center sm:justify-start w-full sm:w-auto"
              data-cursor="view"
            >
              EMAIL ME <ArrowUpRight size={18} className="ml-2" />
            </a>
          </Magnetic>
          <span className="font-mono text-xs text-black/55 dark:text-white/55 text-center sm:text-left">
            TYPICAL RESPONSE TIME &lt; 24 HOURS
          </span>
        </div>
      </div>

      {/* Social Links & Footer Row */}
      <div className="mt-20 relative z-10 w-full">
        {/* Social Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-black/10 dark:border-white/10 bg-transparent">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative py-6 border-b md:border-b-0 border-black/10 dark:border-white/10 flex flex-col items-center justify-center font-mono text-xs font-bold tracking-widest text-black dark:text-white overflow-hidden transition-all duration-300 hover:-translate-y-1 bg-transparent border-r odd:border-r even:border-r-0 md:even:border-r md:last:border-r-0"
              data-cursor="view"
            >
              {/* Background Orange Slide-up Fill */}
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[0.16,1,0.3,1] -z-10" />

              <div className="flex items-center space-x-1.5 group-hover:text-white transition-colors duration-300">
                <span>{social.name}</span>
                <ArrowUpRight size={14} className="transform transition-transform duration-300 group-hover:rotate-45 group-hover:text-white" />
              </div>
            </a>
          ))}
        </div>

        {/* Footer info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center font-mono text-[10px] uppercase text-black/45 dark:text-white/45 tracking-widest space-y-4 md:space-y-0 pt-12">
          <div>
            © 2026 Vinay Gore — ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-6">
            <span>SWISS EDITORIAL FRAMEWORK</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-accent transition-colors font-bold"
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
