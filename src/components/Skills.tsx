import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

interface SkillItem {
  category: string;
  name: string;
  percentage: number;
}

const skillsData: SkillItem[] = [
  { category: 'LANGUAGES', name: 'Python, Java, Javascript (ES6+), HTML/CSS', percentage: 90 },
  { category: 'FRONTEND', name: 'React.js, Tailwind CSS, Redux', percentage: 90 },
  { category: 'BACKEND', name: 'Node.js, Express.js', percentage: 70 },
  { category: 'DATA/ML', name: 'TensorFlow, Keras, Pandas, NumPy, OpenCV', percentage: 75 },
  { category: 'DATABASES', name: 'PostgreSQL, MongoDB, SQL', percentage: 70 },
  { category: 'DESIGN', name: 'UI-UX, Typography, Framer Motion, Canvas', percentage: 80 },
  { category: 'CLOUD & TOOLS', name: 'Git, GitHub, AWS', percentage: 85 },
];

const secondaryTags = [
  'JavaScript ES6+', 'HTML5 Semantic Layout', 'MySQL',
  'Figma Systems', 'SEO Best Practices', 'Web Performance Opt',
  'Responsive Design', 'Docker Basics', 'REST APIs', 'Blender'
];

// Helper percentage count-up component synced with scroll-reveal
const SkillPercentage: React.FC<{ value: number }> = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [isInView, count, value]);

  useEffect(() => {
    return rounded.on('change', (v) => setDisplayValue(v));
  }, [rounded]);

  return <span ref={ref}>{displayValue}%</span>;
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'LANGUAGES', 'FRONTEND', 'BACKEND', 'DATA/ML', 'DATABASES', 'DESIGN', 'CLOUD & TOOLS'];

  const filteredSkills = activeCategory === 'ALL'
    ? skillsData
    : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative py-16 md:py-24 w-full px-4 sm:px-6 md:px-12 lg:px-16 hairline-b scroll-mt-24 bg-white dark:bg-black"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column - Section Header */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs sm:text-sm font-extrabold text-accent tracking-widest uppercase mb-3 sm:mb-4">
              03 / SKILLS
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tightest leading-none text-black dark:text-white">
              TECHNICAL<br />CAPACITY
            </h2>
          </div>
          <div className="hidden lg:block font-mono text-[10px] text-black/45 dark:text-white/45 tracking-widest mt-8">
          </div>
        </div>

        {/* Right Column - Table & Tag Cloud */}
        <div className="lg:col-span-8 space-y-8 md:space-y-10">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 sm:gap-2.5 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 sm:px-3.5 sm:py-2 font-mono text-xs md:text-sm font-bold tracking-wider uppercase transition-all rounded-sm border ${activeCategory === cat
                  ? 'bg-accent text-white border-accent shadow-sm'
                  : 'border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
                  }`}
                data-cursor="view"
              >
                [{cat}]
              </button>
            ))}
          </div>

          {/* Skills Table */}
          <div className="border-t border-black/10 dark:border-white/10">
            {/* Desktop Table Header */}
            <div className="hidden sm:grid sm:grid-cols-12 py-3 px-2 font-mono text-xs text-black/60 dark:text-white/60 tracking-widest uppercase font-bold">
              <div className="col-span-3">CATEGORY</div>
              <div className="col-span-6">SKILL / PLATFORM</div>
              <div className="col-span-3 text-right">PROFICIENCY</div>
            </div>

            {/* Table Body */}
            <div>
              {filteredSkills.map((skill, index) => (
                <div
                  key={`${skill.name}-${index}`}
                  className="py-5 sm:py-6 px-2 border-t border-black/10 dark:border-white/10 group relative overflow-hidden transition-colors"
                >
                  {/* Hover background highlight */}
                  <div className="absolute inset-0 bg-neutral-50/50 dark:bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10" />

                  {/* Responsive Grid/Flex Layout */}
                  <div className="flex flex-col sm:grid sm:grid-cols-12 sm:items-center gap-2 sm:gap-0">
                    {/* Category & Mobile Percentage Header */}
                    <div className="flex justify-between items-center sm:block sm:col-span-3 font-mono text-xs sm:text-sm font-semibold text-accent sm:text-black/70 sm:dark:text-white/70">
                      <span>{skill.category}</span>
                      <span className="sm:hidden font-mono text-lg font-bold text-black dark:text-white">
                        <SkillPercentage value={skill.percentage} />
                      </span>
                    </div>

                    {/* Skill Name & Underline Progress */}
                    <div className="sm:col-span-6 sm:pr-4">
                      <div className="font-sans text-base sm:text-lg font-semibold text-black dark:text-white mb-2">
                        {skill.name}
                      </div>
                      {/* Animated Underline Progress Bar */}
                      <div className="h-1.5 bg-black/10 dark:bg-white/10 w-full relative rounded-full overflow-hidden">
                        <motion.div
                          className="absolute h-full bg-gradient-to-r from-accent via-orange-500 to-amber-500 left-0 top-0 rounded-full shadow-[0_0_12px_rgba(255,90,0,0.4)]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
                        />
                      </div>
                    </div>

                    {/* Desktop Percentage */}
                    <div className="hidden sm:block sm:col-span-3 text-right font-mono text-xl md:text-2xl font-bold text-black dark:text-white">
                      <SkillPercentage value={skill.percentage} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Tags Cloud */}
          <div>
            <h4 className="font-mono text-xs md:text-sm font-bold tracking-widest text-black/70 dark:text-white/70 uppercase mb-4">
              ADDITIONAL TECHNOLOGIES & CONCEPTS
            </h4>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {secondaryTags.map((tag, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                  className="px-3 py-1.5 border border-black/15 dark:border-white/15 text-xs md:text-sm font-mono font-medium text-black/80 dark:text-white/80 uppercase bg-transparent rounded-sm"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
