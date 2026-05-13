import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const experiences = [
  {
    title: "App Developer Intern (React Native)",
    company_name: "DW Innovation",
    date: "Jan 2024 - Present",
    points: [
      "Led cross-platform mobile application development using React Native and Android Studio",
      "Improved application responsiveness by 25%",
      "Worked with Agile methodologies and API integration workflows"
    ],
  },
  {
    title: "Android Development Team Lead",
    company_name: "Google Developer Groups (GDGC), VIT Bhopal",
    date: "Aug 2023 - Dec 2023",
    points: [
      "Led team projects using React Native",
      "Conducted workshops for 50+ students"
    ],
  }
];

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      
      className="relative pl-8 border-l-2 border-[#00e5ff] border-opacity-30 mb-12 last:mb-0"
    >
      {/* Timeline Node */}
      <div className="absolute left-[-9px] top-1 w-4 h-4 bg-[#050816] border-2 border-[#00e5ff] rounded-full shadow-[0_0_10px_rgba(0,229,255,0.8)]"></div>
      
      {/* Content */}
      <div className="premium-glass p-6 relative overflow-hidden group">
        <div className="absolute inset-0 border border-[#7c3aed] opacity-10 group-hover:opacity-40 transition-opacity duration-300"></div>
        
        <span className="text-[#00e5ff] font-mono text-xs uppercase tracking-widest">{experience.date}</span>
        <h3 className="text-white font-bold text-lg mt-1">{experience.title}</h3>
        <p className="text-[#7c3aed] font-mono text-sm mb-4 uppercase">{experience.company_name}</p>
        
        <ul className="space-y-2">
          {experience.points.map((point, i) => (
            <li key={`point-${i}`} className="text-[#e0f7fa] text-sm opacity-70 flex gap-2 font-sans">
              <span className="text-[#00e5ff] font-mono">&gt;</span> {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        
      >
        <p className="system-title sm:text-[18px] text-[14px]">System History</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">Quest Log.</h2>
      </motion.div>

      <div className="mt-10 flex flex-col max-w-3xl mx-auto">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={`experience-${index}`}
            experience={experience}
            index={index}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
