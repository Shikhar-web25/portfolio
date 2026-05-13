import { motion } from 'framer-motion';
import { FiGithub as Github, FiExternalLink as ExternalLink } from 'react-icons/fi';
import SectionWrapper from './SectionWrapper';

const projects = [
  {
    name: "PNG Jewellers Mobile Application Suite",
    description:
      "Designed and developed User, Admin, and Security mobile applications with 50+ responsive screens. Implemented modern interaction design and cross-platform mobile experience.",
    tags: [
      { name: "react native", color: "text-[#00e5ff]" },
      { name: "cross-platform", color: "text-[#7c3aed]" },
      { name: "ui/ux", color: "text-white" },
    ],
    source_code_link: "https://github.com/Shikhar-web25/AdminPNG",
    live_demo_link: "https://www.figma.com/design/4Aq4Xk9dc5q2AEj5oTcmdI/Untitled?node-id=0-1&t=BA7ZHkyjjxpIQeb9-1"
  },
  {
    name: "HeartCare – Real-Time Heart Attack Prediction",
    description:
      "Healthcare UI/UX interfaces with emergency alerts, AI/ML integration, real-time monitoring, and user-centered mobile screens.",
    tags: [
      { name: "ai/ml", color: "text-[#7c3aed]" },
      { name: "healthcare", color: "text-[#00e5ff]" },
      { name: "real-time", color: "text-white" },
    ],
    source_code_link: "https://github.com/Shikhar-web25/Heart-Care",
    live_demo_link: "https://www.figma.com/design/qrMvj1of7bWwE65bvZ4qpj/Untitled?node-id=0-1&t=BA7ZHkyjjxpIQeb9-1"
  },
  {
    name: "Vconnect",
    description:
      "A community-focused platform designed to facilitate seamless communication and resource sharing among users.",
    tags: [
      { name: "react native", color: "text-[#00e5ff]" },
      { name: "community", color: "text-[#7c3aed]" },
      { name: "ui/ux", color: "text-white" },
    ],
    source_code_link: "https://github.com/Shikhar-web25/Vconnect/tree/main",
    live_demo_link: "" // No live demo
  }
];

const ProjectCard = ({ index, name, description, tags, source_code_link, live_demo_link }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      
      whileHover={{ 
        y: -10,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="w-full premium-glass p-6 flex flex-col justify-between cursor-pointer relative group overflow-hidden h-full"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Neon border on hover */}
      <div className="absolute inset-0 border border-[#00e5ff] opacity-10 group-hover:opacity-100 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300 pointer-events-none"></div>
      
      {/* Holographic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00e5ff]/0 via-[#7c3aed]/0 to-[#000]/0 group-hover:from-[#00e5ff]/5 group-hover:via-[#7c3aed]/5 group-hover:to-black/20 transition-all duration-500 pointer-events-none"></div>
      
      <div>
        <div className="border-b border-[#00e5ff] border-opacity-20 pb-2 mb-4 flex justify-between items-center">
          <span className="text-glow-cyan font-mono uppercase text-xs">Objective [{index + 1}]</span>
          <span className="text-white/30 font-mono text-xs">RANK: S</span>
        </div>

        <h3 className="text-white font-bold text-xl font-sans mb-3 group-hover:text-[#00e5ff] transition-colors duration-300">{name}</h3>
        <p className="text-[#e0f7fa] text-sm opacity-70 leading-relaxed font-sans mb-4">{description}</p>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <p key={`${name}-${tag.name}`} className={`text-[11px] ${tag.color} font-mono uppercase border border-opacity-20 px-2 py-0.5 bg-[#000511]`} style={{ borderColor: 'currentColor' }}>
              {tag.name}
            </p>
          ))}
        </div>

        <div className="flex justify-between items-center gap-4 mt-auto">
          <button
            onClick={() => window.open(source_code_link, "_blank")}
            className="flex items-center gap-2 px-4 py-2 bg-transparent hover:bg-[#00e5ff]/5 border border-[#00e5ff] border-opacity-30 hover:border-opacity-100 text-[#00e5ff] font-mono text-xs uppercase tracking-widest transition-all duration-300 w-full justify-center"
          >
            <Github size={14} /> Source Code
          </button>
          
          {/* Conditionally render Live Demo button */}
          {live_demo_link && live_demo_link !== "#" && (
            <button
              onClick={() => window.open(live_demo_link, "_blank")}
              className="flex items-center gap-2 px-4 py-2 bg-[#00e5ff] hover:bg-transparent hover:text-[#00e5ff] border border-[#00e5ff] text-[#000511] font-mono text-xs uppercase font-bold tracking-widest transition-all duration-300 w-full justify-center hover:shadow-[0_0_15px_rgba(0,229,255,0.4)]"
            >
              <ExternalLink size={14} /> Live Demo
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Modules</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">Dungeons.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 text-[#e0f7fa] text-[16px] max-w-3xl leading-[28px] font-sans opacity-70"
        >
          Following quests showcase my skills and experience through real-world examples of my work. Complete the objective to level up.
        </motion.p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Projects, "projects");
