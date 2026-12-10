import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const skillCategories = [
  {
    code: 'BRANCH 01',
    category: 'Languages',
    accent: 'cyan',
    skills: ['C++', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    code: 'BRANCH 02',
    category: 'Frontend',
    accent: 'violet',
    skills: ['HTML', 'Tailwind CSS', 'React.js', 'React Native'],
  },
  {
    code: 'BRANCH 03',
    category: 'Backend & Databases',
    accent: 'cyan',
    skills: ['Node.js', 'Express.js', 'SQL'],
  },
  {
    code: 'BRANCH 04',
    category: 'Cloud',
    accent: 'violet',
    skills: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS VPC'],
  },
  {
    code: 'BRANCH 05',
    category: 'Tools',
    accent: 'cyan',
    skills: ['GitHub', 'VS Code', 'Android Studio', 'Figma'],
  },
];

const Skills = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Capabilities</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Skill Tree.
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((branch, index) => {
          const isCyan = branch.accent === 'cyan';
          return (
            <motion.div
              key={branch.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="premium-glass p-6 relative group overflow-hidden flex flex-col justify-between"
            >
              {/* Neon border on hover */}
              <div
                className={`absolute inset-0 border transition-all duration-300 pointer-events-none ${
                  isCyan
                    ? 'border-[#00e5ff]/20 group-hover:border-[#00e5ff]/80 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                    : 'border-[#7c3aed]/25 group-hover:border-[#7c3aed]/80 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.25)]'
                }`}
              ></div>

              <div>
                <div className="flex items-center justify-between border-b border-[#00e5ff]/20 pb-3 mb-5">
                  <div>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-widest block ${
                        isCyan ? 'text-[#00e5ff]' : 'text-[#a78bfa]'
                      }`}
                    >
                      {branch.code}
                    </span>
                    <h3 className="text-white font-bold text-lg font-mono uppercase tracking-wide mt-0.5">
                      {branch.category}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#e0f7fa]/50 uppercase">
                    [{branch.skills.length} Nodes]
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {branch.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.03, x: 2 }}
                      transition={{ duration: 0.15 }}
                      className="bg-[#000b18]/80 border border-[#00e5ff]/20 hover:border-[#00e5ff] px-3 py-2.5 flex items-center gap-2.5 transition-colors duration-200"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isCyan
                            ? 'bg-[#00e5ff] shadow-[0_0_6px_#00e5ff]'
                            : 'bg-[#7c3aed] shadow-[0_0_6px_#7c3aed]'
                        }`}
                      ></span>
                      <span className="text-[#e0f7fa] font-mono text-xs sm:text-sm truncate">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#e0f7fa]/45 uppercase">
                <span>Attribute Tree</span>
                <span className={isCyan ? 'text-[#00e5ff]/80' : 'text-[#a78bfa]/80'}>
                  [Equipped]
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
};

export default SectionWrapper(Skills, 'skills');
