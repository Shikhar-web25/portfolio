import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const skills = [
  "React.js", "React Native", "UI/UX Design", "Figma", 
  "TypeScript", "JavaScript", "Responsive Design", 
  "Wireframing", "Prototyping", "Interaction Design"
];

const getSkillLevel = (name) => {
  const levels = {
    "React.js": "90%",
    "React Native": "85%",
    "UI/UX Design": "95%",
    "Figma": "90%",
    "TypeScript": "80%",
    "JavaScript": "90%",
    "Responsive Design": "95%",
    "Wireframing": "90%",
    "Prototyping": "85%",
    "Interaction Design": "80%"
  };
  return levels[name] || "85%";
};

const Skills = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Capabilities</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">Skill Tree.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            
            whileHover={{ 
              scale: 1.05, 
              rotateY: 10, 
              rotateX: 10,
              transition: { duration: 0.2 }
            }}
            className="premium-glass p-5 flex flex-col justify-between cursor-pointer relative group overflow-hidden h-32"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Neon border on hover */}
            <div className="absolute inset-0 border border-[#00e5ff] opacity-10 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all duration-300"></div>
            
            {/* Glow effect inside */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#00e5ff]/0 to-[#7c3aed]/0 group-hover:from-[#00e5ff]/5 group-hover:to-[#7c3aed]/5 transition-all duration-300"></div>
            
            <div className="relative z-10">
              <span className="text-white font-mono text-sm uppercase tracking-wider block mb-1">{skill}</span>
              <span className="text-[#00e5ff] font-mono text-xs opacity-70">RANK: S</span>
            </div>
            
            {/* Energy Bar */}
            <div className="relative z-10 w-full">
              <div className="flex justify-between text-xs font-mono text-white/50 mb-1">
                <span>Power</span>
                <span>{getSkillLevel(skill)}</span>
              </div>
              <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: getSkillLevel(skill) }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
                  
                  className="h-full bg-gradient-to-r from-[#00e5ff] to-[#7c3aed]"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Skills, "skills");
