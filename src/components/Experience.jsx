import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const experiences = [
  {
    title: 'App Developer Intern (React Native)',
    company_name: 'DW Innovation',
    date: 'December 2025 – February 2026',
    questType: 'MAIN QUEST // INTERNSHIP',
    points: [
      'Built mobile application screens and UI features using reusable, object-oriented React Native components.',
      'Implemented designer mockups as consistent and responsive application layouts.',
      'Added SQLite-based local storage to reduce redundant network calls and improve performance.',
      'Collaborated with designers and backend engineers in an Agile development environment.',
    ],
  },
  {
    title: 'Android Development Team Lead',
    company_name: 'Google Developer Groups on Campus (GDGC), VIT Bhopal',
    date: 'October 2025 – Present',
    questType: 'GUILD LEADERSHIP // CAMPUS',
    points: [
      'Led a team of 6+ Android developers.',
      'Mentored team members and conducted collaborative coding sessions.',
      'Organized software engineering workshops.',
    ],
  },
];

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-8 border-l-2 border-[#00e5ff]/40 mb-10 last:mb-0"
    >
      {/* Timeline Node */}
      <div className="absolute left-[-9px] top-1.5 w-4 h-4 bg-[#050816] border-2 border-[#00e5ff] rounded-full shadow-[0_0_10px_rgba(0,229,255,0.8)]"></div>

      {/* Content */}
      <div className="premium-glass p-6 sm:p-7 relative overflow-hidden group">
        <div className="absolute inset-0 border border-[#7c3aed]/20 group-hover:border-[#00e5ff]/50 transition-colors duration-300 pointer-events-none"></div>

        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-[#00e5ff] font-mono text-xs uppercase tracking-widest">
            {experience.date}
          </span>
          <span className="text-[11px] font-mono uppercase px-2.5 py-0.5 bg-[#000b18] border border-[#00e5ff]/25 text-[#e0f7fa]/70">
            {experience.questType}
          </span>
        </div>

        <h3 className="text-white font-bold text-xl mt-1 font-sans">
          {experience.title}
        </h3>
        <p className="text-[#a78bfa] font-mono text-sm mb-4 uppercase tracking-wide">
          {experience.company_name}
        </p>

        <ul className="space-y-2.5">
          {experience.points.map((point, i) => (
            <li
              key={`point-${i}`}
              className="text-[#e0f7fa]/85 text-sm leading-relaxed flex gap-2.5 font-sans"
            >
              <span className="text-[#00e5ff] font-mono shrink-0">&gt;</span>
              <span>{point}</span>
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
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System History</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Quest Log.
        </h2>
      </motion.div>

      <div className="mt-10 flex flex-col max-w-4xl mx-auto">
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

export default SectionWrapper(Experience, 'experience');
