import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const playerAttributes = [
  { label: 'University', value: 'VIT Bhopal University' },
  { label: 'Degree', value: 'B.Tech Computer Science and Engineering' },
  { label: 'CGPA', value: '8.11' },
  { label: 'Graduation', value: '2027' },
  { label: 'Class', value: 'Full-Stack Developer' },
  { label: 'Current Level', value: 'S-Rank Developer' },
];

const About = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Details</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Status Window.
        </h2>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Player Status Card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-1 premium-glass p-6 relative overflow-hidden group"
        >
          <div className="absolute inset-0 border border-[#00e5ff] opacity-20 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"></div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-[#00e5ff]/10 flex flex-col items-center justify-center border border-[#00e5ff] shadow-[0_0_20px_rgba(0,229,255,0.3)]">
              <span className="text-[10px] font-mono text-[#00e5ff]/80 uppercase tracking-widest">Rank</span>
              <span className="text-[#00e5ff] font-mono text-2xl font-bold text-glow-cyan">S</span>
            </div>

            <div className="text-center">
              <h3 className="text-white font-bold text-xl font-sans">Shikhar Sharma</h3>
              <p className="text-[#00e5ff] text-xs font-mono tracking-wider uppercase mt-1">
                CLASS: Full-Stack Developer
              </p>
              <span className="inline-block mt-2 px-3 py-0.5 bg-[#7c3aed]/20 border border-[#7c3aed]/50 text-[#e0f7fa] font-mono text-[11px] uppercase tracking-widest">
                S-Rank Developer
              </span>
            </div>

            {/* Academic & System Metrics */}
            <div className="w-full space-y-3 mt-3 pt-4 border-t border-[#00e5ff]/20">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#e0f7fa]/60 uppercase">CGPA</span>
                <span className="text-[#00e5ff] font-bold">8.11 / 10.0</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '81.1%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="h-full bg-gradient-to-r from-[#00e5ff] to-[#7c3aed]"
                />
              </div>

              <div className="flex justify-between items-center text-xs font-mono pt-1">
                <span className="text-[#e0f7fa]/60 uppercase">Graduation</span>
                <span className="text-white font-bold">May 2027</span>
              </div>

              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#e0f7fa]/60 uppercase">Domain</span>
                <span className="text-white">Web • Mobile • AI</span>
              </div>

              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#e0f7fa]/60 uppercase">System Status</span>
                <span className="text-[#00e5ff] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse"></span>
                  Online
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Player Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-2 premium-glass p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute inset-0 border border-[#7c3aed] opacity-20 pointer-events-none"></div>

          <div>
            <div className="border-b border-[#00e5ff]/25 pb-3 mb-5 flex justify-between items-center">
              <span className="text-glow-cyan font-mono uppercase text-sm tracking-wider">
                Player Profile
              </span>
              <span className="text-[#7c3aed] font-mono text-xs uppercase tracking-widest">
                [ ID: VITB-CSE-27 ]
              </span>
            </div>

            <p className="text-[#e0f7fa]/90 text-base sm:text-[17px] leading-[1.8] font-sans">
              <span className="text-[#00e5ff] font-mono mr-2">&gt;</span>
              Computer Science undergraduate at VIT Bhopal with hands-on experience building full-stack web applications, cross-platform mobile applications, and AI-powered systems. Passionate about software engineering, problem-solving, and creating practical solutions to real-world challenges.
            </p>
          </div>

          {/* Structured RPG Attributes Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 border-t border-[#00e5ff]/20 pt-6">
            {playerAttributes.map((attr) => (
              <div
                key={attr.label}
                className="bg-[#000b18]/60 border border-[#00e5ff]/15 px-4 py-3 hover:border-[#00e5ff]/50 transition-colors"
              >
                <span className="text-[#00e5ff]/70 font-mono text-[11px] uppercase tracking-wider block">
                  {attr.label}
                </span>
                <p className="text-white text-sm font-sans font-medium mt-1">
                  {attr.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, 'about');
