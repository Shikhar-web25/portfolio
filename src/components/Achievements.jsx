import { motion } from 'framer-motion';
import { Trophy, Award } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const achievements = [
  'Winner – CODEVERSE Hackathon 2025.',
  'Top 100 Finalist – Youth Ideathon 2025 among 15,000+ teams; presented the solution at IIT Delhi.',
  'Open Source Contributor – GirlScript Summer of Code 2024.',
  'Open Source Contributor – Hacktoberfest 2024.',
];

const certifications = [
  {
    issuer: 'NPTEL',
    title: 'Introduction to Machine Learning',
  },
  {
    issuer: 'Coursera',
    title: 'Bits and Bytes of Computer Networking',
  },
];

const Achievements = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Milestones</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Achievements.
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
        {/* Left: Achievement Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={`achievement-${index}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="premium-glass p-5 flex items-start gap-4 cursor-default relative group"
            >
              <div className="absolute inset-0 border border-[#00e5ff]/15 group-hover:border-[#00e5ff] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300 pointer-events-none"></div>

              <div className="bg-[#00e5ff]/10 p-3 border border-[#00e5ff]/60 shadow-[0_0_10px_rgba(0,229,255,0.25)] shrink-0">
                <Trophy size={20} className="text-[#00e5ff]" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[#a78bfa] font-mono text-[11px] uppercase font-bold">
                    Title Acquired
                  </span>
                  <span className="text-[#00e5ff] font-mono text-[10px] font-bold">
                    [COMPLETE]
                  </span>
                </div>
                <p className="text-white text-sm font-sans font-medium leading-relaxed">
                  {achievement}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Hackathon Winner Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute inset-0 bg-[#00e5ff] rounded-lg filter blur-[80px] opacity-20 -z-10 pointer-events-none"></div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative premium-glass p-3 border border-[#00e5ff]/40 hover:border-[#00e5ff] hover:shadow-[0_0_20px_rgba(0,229,255,0.45)] transition-all duration-300"
          >
            <div className="absolute top-0 left-0 border-t-2 border-l-2 border-[#00e5ff] w-4 h-4"></div>
            <div className="absolute top-0 right-0 border-t-2 border-r-2 border-[#00e5ff] w-4 h-4"></div>
            <div className="absolute bottom-0 left-0 border-b-2 border-l-2 border-[#00e5ff] w-4 h-4"></div>
            <div className="absolute bottom-0 right-0 border-b-2 border-r-2 border-[#00e5ff] w-4 h-4"></div>

            <img
              src="/hackathon_winner.jpeg"
              alt="CODEVERSE Hackathon Winner"
              className="w-full max-w-[300px] h-auto object-contain rounded-sm"
            />

            <div className="mt-3 text-center">
              <span className="text-[#00e5ff] font-mono text-xs uppercase tracking-widest font-bold">
                Quest Reward
              </span>
            </div>

            <div className="absolute top-4 right-4 bg-[#00e5ff] text-[#000511] font-mono text-xs px-2 py-0.5 font-bold shadow-[0_0_10px_#00e5ff]">
              RANK: S
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Certifications Sub-section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-14 pt-10 border-t border-[#00e5ff]/15"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="system-title text-xs sm:text-sm">Verified Credentials</p>
            <h3 className="text-white font-bold text-2xl font-mono uppercase mt-1">
              Certifications.
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="premium-glass p-5 flex items-center gap-4 relative group"
            >
              <div className="absolute inset-0 border border-[#7c3aed]/25 group-hover:border-[#00e5ff]/80 transition-colors duration-300 pointer-events-none"></div>

              <div className="bg-[#7c3aed]/15 p-3 border border-[#7c3aed]/60 shrink-0">
                <Award size={20} className="text-[#a78bfa]" />
              </div>

              <div className="flex-1">
                <span className="text-[#00e5ff] font-mono text-xs uppercase tracking-wider block">
                  {cert.issuer}
                </span>
                <p className="text-white font-sans font-medium text-base mt-0.5">
                  {cert.title}
                </p>
              </div>

              <span className="text-[#00e5ff]/80 font-mono text-[11px] uppercase shrink-0">
                [VERIFIED]
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Achievements, 'achievements');
