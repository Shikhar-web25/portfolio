import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const About = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Details</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">Status Window.</h2>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          
          className="md:col-span-1 premium-glass p-6 relative overflow-hidden group"
        >
          {/* Glowing border effect on hover */}
          <div className="absolute inset-0 border border-[#00e5ff] opacity-20 group-hover:opacity-60 transition-opacity duration-500"></div>
          
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-[#00e5ff]/10 flex items-center justify-center border border-[#00e5ff] shadow-[0_0_15px_rgba(0,229,255,0.3)]">
              <span className="text-[#00e5ff] font-mono text-xl font-bold">LVL 1</span>
            </div>
            <div className="text-center">
              <h3 className="text-white font-bold text-lg">Shikhar Sharma</h3>
              <p className="text-[#00e5ff] text-xs font-mono tracking-wider">CLASS: S-RANK DEVELOPER</p>
            </div>
            
            {/* Stats Bars */}
            <div className="w-full space-y-4 mt-2">
              <div>
                <div className="flex justify-between text-xs font-mono text-white mb-1">
                  <span>HP (Creativity)</span>
                  <span>100 / 100</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    
                    className="h-full bg-gradient-to-r from-[#ff3366] to-[#ff0055]"
                  ></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-white mb-1">
                  <span>MP (Logic)</span>
                  <span>100 / 100</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1, delay: 0.7 }}
                    
                    className="h-full bg-gradient-to-r from-[#00e5ff] to-[#00a2ff]"
                  ></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-white mb-1">
                  <span>STM (UI/UX)</span>
                  <span>95 / 100</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "95%" }}
                    transition={{ duration: 1, delay: 0.9 }}
                    
                    className="h-full bg-gradient-to-r from-[#7c3aed] to-[#aa00ff]"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          
          className="md:col-span-2 premium-glass p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 border border-[#7c3aed] opacity-20"></div>
          
          <div className="border-b border-[#00e5ff] border-opacity-30 pb-2 mb-4">
            <span className="text-glow-cyan font-mono uppercase text-sm">Player Profile</span>
          </div>
          
          <p className="text-[#e0f7fa] text-[16px] leading-[28px] font-mono">
            <span className="text-[#00e5ff]">&gt;</span> UI/UX-focused Mobile App Developer with experience designing and developing responsive mobile applications using React Native, TypeScript, and Figma.<br/><br/>
            <span className="text-[#00e5ff]">&gt;</span> Skilled in User Interface Design, User Experience Design, wireframing, prototyping, interaction design, and usability testing.<br/><br/>
            <span className="text-[#00e5ff]">&gt;</span> Passionate about creating intuitive, user-friendly, and visually engaging digital experiences through responsive and user-centered design.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-800 pt-4">
            <div>
              <span className="text-gray-500 font-mono text-xs uppercase">Specialization</span>
              <p className="text-white text-sm font-mono">Mobile App Development</p>
            </div>
            <div>
              <span className="text-gray-500 font-mono text-xs uppercase">Active Quests</span>
              <p className="text-white text-sm font-mono">Mastering 3D Web & Mobile</p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
