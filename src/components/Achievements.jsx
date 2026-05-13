import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const achievements = [
  "Top 100 in YOUTH IDEATHON 2025 among 15,000+ teams",
  "Winner of CODEVERSE Hackathon 2025",
  "GSSoC 2024 Contributor",
  "Hacktoberfest 2024 Contributor"
];

const Achievements = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Milestones</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">Achievements.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        
        {/* Left: Achievement Cards */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={`achievement-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.2 }
              }}
              className="premium-glass p-6 flex items-center gap-4 cursor-default relative group"
            >
              {/* Glowing border on hover */}
              <div className="absolute inset-0 border border-[#00e5ff] opacity-10 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all duration-300"></div>
              
              <div className="bg-[#00e5ff]/10 p-3 border border-[#00e5ff] shadow-[0_0_10px_rgba(0,229,255,0.3)] shrink-0">
                <Trophy size={20} className="text-[#00e5ff]" />
              </div>
              
              <div className="flex-1">
                <span className="text-[#7c3aed] font-mono text-xs uppercase block mb-1 font-bold">Title Acquired</span>
                <p className="text-white text-sm font-sans font-medium leading-tight">
                  {achievement}
                </p>
              </div>
              
              <div className="text-[#00e5ff] font-mono text-xs font-bold shrink-0">[COMPLETE]</div>
            </motion.div>
          ))}
        </div>

        {/* Right: Hackathon Winner Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center items-center"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-[#00e5ff] rounded-lg filter blur-[80px] opacity-20 -z-10"></div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative premium-glass p-3 border border-[#00e5ff] border-opacity-30 hover:border-opacity-100 hover:shadow-[0_0_20px_#00e5ff] transition-all duration-300"
          >
            {/* Corner Brackets for Sci-Fi/System effect */}
            <div className="absolute top-0 left-0 border-t-2 border-l-2 border-[#00e5ff] w-4 h-4"></div>
            <div className="absolute top-0 right-0 border-t-2 border-r-2 border-[#00e5ff] w-4 h-4"></div>
            <div className="absolute bottom-0 left-0 border-b-2 border-l-2 border-[#00e5ff] w-4 h-4"></div>
            <div className="absolute bottom-0 right-0 border-b-2 border-r-2 border-[#00e5ff] w-4 h-4"></div>
            
            <img 
              src="/hackathon_winner.jpeg" 
              alt="Hackathon Winner" 
              className="w-full max-w-[300px] h-auto object-contain rounded-sm"
            />
            
            <div className="mt-3 text-center">
              <span className="text-[#00e5ff] font-mono text-xs uppercase tracking-widest font-bold">Quest Reward</span>
            </div>
            
            <div className="absolute top-4 right-4 bg-[#00e5ff] text-[#000511] font-mono text-xs px-2 py-0.5 font-bold shadow-[0_0_10px_#00e5ff]">
              RANK: S
            </div>
          </motion.div>
        </motion.div>

      </div>
    </>
  );
};

export default SectionWrapper(Achievements, "achievements");
