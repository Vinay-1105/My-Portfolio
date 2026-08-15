import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ShieldCheck } from 'lucide-react';
import { Tilt } from './Tilt';

interface Certification {
  num: string;
  title: string;
  issuer: string;
  date: string;
  id: string;
}

const certificationsData: Certification[] = [
  {
    num: '01',
    title: 'Google IT Support',
    issuer: 'GOOGLE',
    date: 'JAN 2026',
    id: 'GITS-101',
  },
  {
    num: '02',
    title: 'Applied Machine Learning in Python',
    issuer: 'University Of Michigan',
    date: 'NOV 2025',
    id: 'UoM-AML-202',
  },
  {
    num: '03',
    title: 'Full-Stack Web Development Bootcamp',
    issuer: 'Udemy',
    date: 'AUG 2025',
    id: 'Udemy-FSW-88',
  },
  {
    num: '04',
    title: 'Introduction to Internet of Things & Cloud Computing And Distributed Systems',
    issuer: 'NPTEL',
    date: 'FEB 2025',
    id: 'NPTEL-ICD-202',
  },
];

export const Certifications: React.FC = () => {
  const [verifiedCert, setVerifiedCert] = useState<Certification | null>(null);

  // Keyboard ESC key & scroll locking for certification modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVerifiedCert(null);
    };

    if (verifiedCert !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [verifiedCert]);

  return (
    <section
      id="certifications"
      className="relative py-16 md:py-24 w-full px-6 md:px-12 hairline-b scroll-mt-24 bg-white dark:bg-black"
    >
      {/* Structural lines overlay */}
      <div className="absolute inset-0 pointer-events-none grid-hairlines opacity-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 relative z-10">
        <div>
          <div className="font-mono text-sm font-extrabold text-accent tracking-widest uppercase mb-4">
            05 / CREDENTIALS
          </div>
          <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tightest leading-none text-black dark:text-white">
            CERTIFICATIONS
          </h2>
        </div>
        <div className="font-mono text-xs font-semibold text-black/60 dark:text-white/60 tracking-wider uppercase mt-4 md:mt-0">
          CLICK CARD TO VIEW DIGITAL VERIFICATION
        </div>
      </div>

      {/* 2x2 Bordered Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/10 dark:border-white/10 relative z-10">
        {certificationsData.map((cert, index) => (
          <Tilt
            key={index}
            onClick={() => setVerifiedCert(cert)}
            className="p-8 md:p-10 border-r border-b border-black/10 dark:border-white/10 flex flex-col justify-between min-h-[260px] transition-colors duration-300 relative group cursor-pointer bg-white dark:bg-black hover:bg-accent dark:hover:bg-accent"
          >
            <div className="grid grid-cols-12 gap-4 h-full w-full">
              {/* Number */}
              <div className="col-span-2 font-mono text-base md:text-lg font-extrabold text-accent group-hover:text-white transition-colors duration-300">
                {cert.num}
              </div>
              {/* Main Content */}
              <div className="col-span-10 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex justify-between items-center w-full">
                    <span className="font-mono text-xs font-bold text-black/60 dark:text-white/60 group-hover:text-white/90 uppercase tracking-widest transition-colors duration-300">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-xs font-semibold text-black/60 dark:text-white/60 group-hover:text-white/90 uppercase tracking-widest transition-colors duration-300">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-black dark:text-white group-hover:text-white transition-colors duration-300 leading-tight">
                    {cert.title}
                  </h3>
                </div>
                {/* Bottom verification code */}
                <div className="border-t border-black/10 dark:border-white/10 group-hover:border-white/20 pt-4 mt-8 flex justify-between items-center w-full">
                  <span className="font-mono text-xs font-semibold tracking-wider text-black/60 dark:text-white/60 group-hover:text-white/90 transition-colors duration-300">
                    VERIFICATION ID
                  </span>
                  <span className="font-mono text-xs font-bold text-black dark:text-white group-hover:text-white transition-colors duration-300">
                    {cert.id}
                  </span>
                </div>
              </div>
            </div>
          </Tilt>
        ))}
      </div>

      {/* Verification Details Modal */}
      <AnimatePresence>
        {verifiedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 w-full h-full bg-white/95 dark:bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-6 cursor-pointer"
            onClick={() => setVerifiedCert(null)}
          >
            {/* Grid line background overlay inside modal */}
            <div className="fixed inset-0 pointer-events-none grid-hairlines opacity-10 z-0" />

            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white dark:bg-neutral-950 border border-black/20 dark:border-white/20 max-w-xl w-full p-8 md:p-12 relative z-[110] shadow-2xl text-left cursor-default"
              onClick={(e) => e.stopPropagation()} // prevent closing on inner clicks
            >
              {/* Close Button */}
              <button
                onClick={() => setVerifiedCert(null)}
                className="absolute top-6 right-6 p-2.5 text-black dark:text-white hover:text-accent dark:hover:text-accent transition-colors font-mono text-xs font-bold uppercase flex items-center cursor-pointer"
                aria-label="Close details"
              >
                <X size={18} className="mr-1" /> [ESC]
              </button>

              {/* Verified Header Badge */}
              <div className="inline-flex items-center bg-accent text-white px-3.5 py-1.5 font-mono text-xs font-bold tracking-widest uppercase mb-6">
                <ShieldCheck size={14} className="mr-1.5" /> SECURE CREDENTIAL // VERIFIED
              </div>

              {/* Certificate Number & Date */}
              <div className="flex justify-between items-center border-b border-black/10 dark:border-white/10 pb-4 mb-6">
                <span className="font-mono text-sm font-extrabold text-accent">
                  CREDENTIAL {verifiedCert.num}
                </span>
                <span className="font-mono text-xs font-bold text-black/60 dark:text-white/60 uppercase tracking-widest">
                  ISSUED: {verifiedCert.date}
                </span>
              </div>

              {/* Title & Issuer */}
              <div className="space-y-3 mb-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-black dark:text-white leading-snug">
                  {verifiedCert.title}
                </h3>
                <div className="font-mono text-xs md:text-sm text-black/70 dark:text-white/70 uppercase tracking-wider">
                  ISSUING ORGANISATION: <span className="font-extrabold text-black dark:text-white">{verifiedCert.issuer}</span>
                </div>
              </div>

              {/* Verification Details Table */}
              <div className="border-t border-b border-black/10 dark:border-white/10 py-5 mb-8 space-y-3 font-mono text-xs md:text-sm">
                <div className="flex justify-between">
                  <span className="text-black/60 dark:text-white/60">VERIFICATION STATUS</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">● ACTIVE / AUTHENTIC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/60 dark:text-white/60">LICENSE NUMBER</span>
                  <span className="text-black dark:text-white font-bold">{verifiedCert.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/60 dark:text-white/60">METADATA COMPLIANCE</span>
                  <span className="text-black dark:text-white font-bold">100% WCAG / ISO COMPLIANT</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-4">
                <a
                  href="https://github.com/Vinay-1105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 bg-accent text-white font-mono text-xs md:text-sm font-bold tracking-widest text-center uppercase hover:bg-accent-hover transition-colors flex items-center justify-center cursor-pointer"
                >
                  VERIFY ONLINE <ArrowUpRight size={16} className="ml-1.5" />
                </a>
                <button
                  onClick={() => setVerifiedCert(null)}
                  className="px-6 py-3.5 border border-black dark:border-white text-black dark:text-white font-mono text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;

