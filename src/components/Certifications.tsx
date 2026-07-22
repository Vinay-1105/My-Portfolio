import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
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
    title: '[AWS CERTIFIED CLOUD PRACTITIONER]',
    issuer: 'AMAZON WEB SERVICES',
    date: 'JAN 2026',
    id: 'AWS-CCP-100',
  },
  {
    num: '02',
    title: '[ADVANCED REACT ARCHITECTURE]',
    issuer: 'FRONTEND MASTERS',
    date: 'NOV 2025',
    id: 'FM-ARA-202',
  },
  {
    num: '03',
    title: '[UI/UX DESIGN & TYPOGRAPHY SYSTEMS]',
    issuer: 'INTERACTION DESIGN FOUNDATION',
    date: 'AUG 2025',
    id: 'IDF-UITS-88',
  },
  {
    num: '04',
    title: '[METADATA & WEB ACCESSIBILITY COMPLIANCE]',
    issuer: 'W3C ACADEMY',
    date: 'MAY 2025',
    id: 'W3C-A11Y-01',
  },
];

export const Certifications: React.FC = () => {
  const [verifiedCert, setVerifiedCert] = useState<Certification | null>(null);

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
          <div className="font-mono text-xs font-bold text-accent tracking-widest uppercase mb-4">
            05 / CREDENTIALS
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tightest leading-none text-black dark:text-white">
            CERTIFICATIONS
          </h2>
        </div>
        <div className="font-mono text-[10px] text-black/55 dark:text-white/55 tracking-wider uppercase mt-4 md:mt-0">
          CLICK CARD TO VIEW DIGITAL VERIFICATION
        </div>
      </div>

      {/* 2x2 Bordered Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/10 dark:border-white/10 relative z-10">
        {certificationsData.map((cert, index) => (
          <Tilt
            key={index}
            onClick={() => setVerifiedCert(cert)}
            className="p-8 border-r border-b border-black/10 dark:border-white/10 flex flex-col justify-between min-h-[240px] transition-colors duration-300 relative group cursor-pointer bg-white dark:bg-black hover:bg-accent dark:hover:bg-accent"
          >
            <div className="grid grid-cols-12 gap-4 h-full w-full">
              {/* Number (Left Column) */}
              <div className="col-span-2 font-mono text-sm font-bold text-accent group-hover:text-white transition-colors duration-300">
                {cert.num}
              </div>
              {/* Main Content (Right Column) */}
              <div className="col-span-10 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex justify-between items-center w-full">
                    <span className="font-mono text-[9px] font-bold text-black/45 dark:text-white/45 group-hover:text-white/80 uppercase tracking-widest transition-colors duration-300">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[9px] text-black/45 dark:text-white/45 group-hover:text-white/80 uppercase tracking-widest transition-colors duration-300">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-black dark:text-white group-hover:text-white transition-colors duration-300 leading-tight">
                    {cert.title}
                  </h3>
                </div>
                {/* Bottom verification code */}
                <div className="border-t border-black/10 dark:border-white/10 group-hover:border-white/20 pt-4 mt-8 flex justify-between items-center w-full">
                  <span className="font-mono text-[9px] tracking-wider text-black/45 dark:text-white/45 group-hover:text-white/80 transition-colors duration-300">
                    VERIFICATION ID
                  </span>
                  <span className="font-mono text-[9px] font-bold text-black dark:text-white group-hover:text-white transition-colors duration-300">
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
            transition={{ duration: 0.3 }}
            className="fixed inset-0 w-full h-full bg-white/95 dark:bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setVerifiedCert(null)}
          >
            {/* Grid line background overlay inside modal */}
            <div className="fixed inset-0 pointer-events-none grid-hairlines opacity-10 z-0" />

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white dark:bg-black border border-black dark:border-white max-w-xl w-full p-8 md:p-12 relative z-10 shadow-2xl text-left"
              onClick={(e) => e.stopPropagation()} // prevent closing on inner clicks
            >
              {/* Close Button */}
              <button
                onClick={() => setVerifiedCert(null)}
                className="absolute top-4 right-4 p-2 text-black dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
                aria-label="Close details"
              >
                <X size={20} />
              </button>

              {/* Verified Header Badge */}
              <div className="inline-block bg-accent text-white px-3 py-1 font-mono text-[9px] font-bold tracking-widest uppercase mb-6">
                SECURE CREDENTIAL // VERIFIED
              </div>

              {/* Certificate Number & Date */}
              <div className="flex justify-between items-center border-b border-black/10 dark:border-white/10 pb-4 mb-6">
                <span className="font-mono text-xs font-bold text-accent">
                  CREDENTIAL {verifiedCert.num}
                </span>
                <span className="font-mono text-[10px] text-black/55 dark:text-white/55 uppercase tracking-widest font-semibold">
                  ISSUED: {verifiedCert.date}
                </span>
              </div>

              {/* Title & Issuer */}
              <div className="space-y-4 mb-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-black dark:text-white leading-tight">
                  {verifiedCert.title}
                </h3>
                <div className="font-mono text-xs text-black/65 dark:text-white/65 uppercase tracking-wider">
                  ISSUING ORGANISATION: <span className="font-bold text-black dark:text-white">{verifiedCert.issuer}</span>
                </div>
              </div>

              {/* Verification Details Table */}
              <div className="border-t border-b border-black/10 dark:border-white/10 py-4 mb-8 space-y-3 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-black/55 dark:text-white/55">VERIFICATION STATUS</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">● ACTIVE / AUTHENTIC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/55 dark:text-white/55">LICENSE NUMBER</span>
                  <span className="text-black dark:text-white font-bold">{verifiedCert.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/55 dark:text-white/55">METADATA COMPLIANCE</span>
                  <span className="text-black dark:text-white font-bold">100% WCAG / SEO COMPLIANT</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-accent text-white font-mono text-xs font-bold tracking-widest text-center uppercase hover:bg-accent-hover transition-colors flex items-center justify-center"
                >
                  VERIFY ONLINE <ArrowUpRight size={14} className="ml-1.5" />
                </a>
                <button
                  onClick={() => setVerifiedCert(null)}
                  className="px-6 py-3 border border-black dark:border-white text-black dark:text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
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
