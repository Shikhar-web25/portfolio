import { motion } from 'framer-motion';
import { FiGithub as Github, FiExternalLink as ExternalLink } from 'react-icons/fi';
import {
  Activity,
  HeartPulse,
  ShieldCheck,
  Smartphone,
  Users,
  Stethoscope,
} from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const projects = [
  {
    name: 'MediFlow – AI Healthcare Appointment Platform',
    category: 'FULL-STACK // AI HEALTHCARE',
    featured: true,
    icon: Stethoscope,
    description:
      'A full-stack healthcare platform designed to simplify doctor appointments and patient management.',
    features: [
      'Role-based dashboards for patients, doctors, and administrators',
      'Appointment booking, rescheduling, and cancellation',
      'Doctor availability and appointment management',
      'AI-generated pre-visit summaries & medication reminders',
      'Email notifications & Google Calendar synchronization',
    ],
    tags: [
      { name: 'React', color: 'text-[#00e5ff]' },
      { name: 'Node.js', color: 'text-[#a78bfa]' },
      { name: 'Express.js', color: 'text-white' },
      { name: 'PostgreSQL', color: 'text-[#00e5ff]' },
    ],
    source_code_link: 'https://github.com/Shikhar-web25/MediFlow',
    live_demo_link: 'https://medicare-unthinkable.onrender.com',
    demo_label: 'Live Demo',
  },
  {
    name: 'ECG Heartbeat Classification System',
    category: 'MACHINE LEARNING // SIGNAL PROCESSING',
    featured: false,
    icon: Activity,
    description:
      'Developed a machine learning-based ECG heartbeat classification system using more than 100,000 ECG samples.',
    features: [
      'Benchmarked multiple classification algorithms',
      'Built a custom preprocessing and feature engineering pipeline',
      'Achieved 98% classification accuracy',
    ],
    tags: [
      { name: 'Python', color: 'text-[#00e5ff]' },
      { name: 'TensorFlow', color: 'text-[#a78bfa]' },
      { name: 'Scikit-Learn', color: 'text-white' },
    ],
    source_code_link: 'https://github.com/Shikhar-web25/ECG-Heartbeat-Classification-System',
    live_demo_link: '',
  },
  {
    name: 'SuRaksha – AI Compliance Audit System',
    category: 'AI SYSTEMS // AWS DEPLOYMENT',
    featured: false,
    icon: ShieldCheck,
    description:
      'An AI-powered regulatory compliance auditing platform for automated document analysis.',
    features: [
      'Developed the React frontend for regulatory document analysis',
      'Deployed and configured the application on AWS EC2',
      'Used Linux, Nginx, and systemd services for process management',
    ],
    tags: [
      { name: 'FastAPI', color: 'text-[#00e5ff]' },
      { name: 'React.js', color: 'text-[#a78bfa]' },
      { name: 'AWS EC2', color: 'text-white' },
      { name: 'SQLite', color: 'text-[#00e5ff]' },
    ],
    source_code_link: 'https://github.com/Shikhar-web25/SuRaksha',
    live_demo_link: '',
  },
  {
    name: 'PNG Jewellers Mobile Application Suite',
    category: 'MOBILE // UI/UX SUITE',
    featured: false,
    icon: Smartphone,
    description:
      'Designed and developed User, Admin, and Security mobile applications with 50+ responsive screens. Implemented modern interaction design and cross-platform mobile experience.',
    features: [
      'User, Admin, and Security mobile applications',
      '50+ responsive screens with modern interaction design',
    ],
    tags: [
      { name: 'React Native', color: 'text-[#00e5ff]' },
      { name: 'Cross-Platform', color: 'text-[#a78bfa]' },
      { name: 'UI/UX', color: 'text-white' },
    ],
    source_code_link: 'https://github.com/Shikhar-web25/AdminPNG',
    live_demo_link:
      'https://www.figma.com/design/4Aq4Xk9dc5q2AEj5oTcmdI/Untitled?node-id=0-1&t=BA7ZHkyjjxpIQeb9-1',
    demo_label: 'Prototype',
  },
  {
    name: 'HeartCare – Real-Time Heart Attack Prediction',
    category: 'HEALTHCARE // MOBILE AI',
    featured: false,
    icon: HeartPulse,
    description:
      'Healthcare UI/UX interfaces with emergency alerts, AI/ML integration, real-time monitoring, and user-centered mobile screens.',
    features: [
      'Emergency alerts and real-time health monitoring UI',
      'AI/ML integration with user-centered mobile screens',
    ],
    tags: [
      { name: 'AI/ML', color: 'text-[#a78bfa]' },
      { name: 'Healthcare', color: 'text-[#00e5ff]' },
      { name: 'Real-Time', color: 'text-white' },
    ],
    source_code_link: 'https://github.com/Shikhar-web25/Heart-Care',
    live_demo_link:
      'https://www.figma.com/design/qrMvj1of7bWwE65bvZ4qpj/Untitled?node-id=0-1&t=BA7ZHkyjjxpIQeb9-1',
    demo_label: 'Prototype',
  },
  {
    name: 'Vconnect',
    category: 'COMMUNITY // MOBILE PLATFORM',
    featured: false,
    icon: Users,
    description:
      'A community-focused platform designed to facilitate seamless communication and resource sharing among users.',
    features: [
      'Community communication and resource sharing workflows',
      'Responsive cross-platform mobile experience',
    ],
    tags: [
      { name: 'React Native', color: 'text-[#00e5ff]' },
      { name: 'Community', color: 'text-[#a78bfa]' },
      { name: 'UI/UX', color: 'text-white' },
    ],
    source_code_link: 'https://github.com/Shikhar-web25/Vconnect/tree/main',
    live_demo_link: '',
  },
];

const ProjectPreview = ({ icon: Icon, category, featured }) => (
  <div
    className={`relative h-28 mb-5 overflow-hidden border ${
      featured
        ? 'border-[#00e5ff]/60 bg-gradient-to-br from-[#00e5ff]/15 via-[#000b18] to-[#7c3aed]/20'
        : 'border-[#00e5ff]/20 bg-gradient-to-br from-[#000b18] via-[#020c1b] to-[#7c3aed]/10'
    }`}
  >
    {/* Subtle HUD Grid */}
    <div
      className="absolute inset-0 opacity-20 pointer-events-none"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(0,229,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,229,255,0.18) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    />

    {/* Corner Brackets */}
    <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-[#00e5ff]/70" />
    <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-[#00e5ff]/70" />

    <div className="relative z-10 h-full flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div
          className={`p-3 border ${
            featured
              ? 'bg-[#00e5ff]/20 border-[#00e5ff] shadow-[0_0_15px_rgba(0,229,255,0.4)]'
              : 'bg-[#000511]/80 border-[#00e5ff]/30 group-hover:border-[#00e5ff]'
          } transition-colors`}
        >
          <Icon size={24} className="text-[#00e5ff]" />
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#00e5ff]/80 block">
            {category}
          </span>
          <span className="text-xs font-mono text-white/60">
            {featured ? 'STATUS: LIVE DEPLOYMENT' : 'STATUS: VERIFIED BUILD'}
          </span>
        </div>
      </div>

      {featured && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#00e5ff] text-[#000511] font-mono text-[10px] font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(0,229,255,0.6)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#000511] animate-ping" />
          LIVE
        </span>
      )}
    </div>
  </div>
);

const ProjectCard = ({
  index,
  name,
  category,
  featured,
  icon,
  description,
  features,
  tags,
  source_code_link,
  live_demo_link,
  demo_label,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{
        y: -6,
        transition: { duration: 0.25 },
      }}
      className={`w-full premium-glass p-6 flex flex-col justify-between relative group overflow-hidden h-full ${
        featured ? 'shadow-[0_0_30px_rgba(0,229,255,0.18)]' : ''
      }`}
    >
      {/* Neon border */}
      <div
        className={`absolute inset-0 border transition-all duration-300 pointer-events-none ${
          featured
            ? 'border-[#00e5ff]/60 group-hover:border-[#00e5ff] group-hover:shadow-[0_0_25px_rgba(0,229,255,0.45)]'
            : 'border-[#00e5ff]/15 group-hover:border-[#00e5ff]/80 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.3)]'
        }`}
      ></div>

      {/* Holographic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00e5ff]/0 via-[#7c3aed]/0 to-transparent group-hover:from-[#00e5ff]/5 group-hover:via-[#7c3aed]/5 transition-all duration-500 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="border-b border-[#00e5ff]/20 pb-2 mb-4 flex justify-between items-center">
          <span className="text-glow-cyan font-mono uppercase text-xs">
            Objective [{String(index + 1).padStart(2, '0')}]
          </span>
          <span
            className={`font-mono text-xs ${
              featured ? 'text-[#00e5ff] font-bold' : 'text-white/40'
            }`}
          >
            {featured ? 'FEATURED // S-RANK' : 'RANK: S'}
          </span>
        </div>

        <ProjectPreview icon={icon} category={category} featured={featured} />

        <h3 className="text-white font-bold text-xl font-sans mb-2.5 group-hover:text-[#00e5ff] transition-colors duration-300 leading-snug">
          {name}
        </h3>
        <p className="text-[#e0f7fa]/80 text-sm leading-relaxed font-sans mb-4">
          {description}
        </p>

        {features && features.length > 0 && (
          <ul className="space-y-1.5 mb-5">
            {features.map((feat, idx) => (
              <li
                key={`${name}-feat-${idx}`}
                className="text-[#e0f7fa]/70 text-xs leading-relaxed flex gap-2 font-sans"
              >
                <span className="text-[#00e5ff] font-mono shrink-0">&gt;</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="relative z-10 pt-2">
        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <span
              key={`${name}-${tag.name}`}
              className={`text-[11px] ${tag.color} font-mono uppercase border border-current/30 px-2 py-0.5 bg-[#000511]`}
            >
              {tag.name}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch gap-3 mt-auto">
          {source_code_link && (
            <a
              href={source_code_link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-transparent hover:bg-[#00e5ff]/10 border border-[#00e5ff]/40 hover:border-[#00e5ff] text-[#00e5ff] font-mono text-xs uppercase tracking-widest transition-all duration-300 w-full justify-center"
            >
              <Github size={14} /> Source Code
            </a>
          )}

          {live_demo_link && live_demo_link !== '#' && (
            <a
              href={live_demo_link}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase font-bold tracking-widest transition-all duration-300 w-full justify-center border ${
                featured
                  ? 'bg-[#00e5ff] hover:bg-transparent text-[#000511] hover:text-[#00e5ff] border-[#00e5ff] shadow-[0_0_20px_rgba(0,229,255,0.45)]'
                  : 'bg-[#7c3aed]/20 hover:bg-[#7c3aed] text-[#e0f7fa] hover:text-white border-[#7c3aed]/60'
              }`}
            >
              <ExternalLink size={14} /> {demo_label || 'Live Demo'}
            </a>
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
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">System Modules</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Dungeons.
        </h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-3 text-[#e0f7fa]/75 text-[16px] max-w-3xl leading-[28px] font-sans"
        >
          Cleared dungeons and deployed systems spanning full-stack web applications, machine learning pipelines, cloud infrastructure, and cross-platform mobile apps.
        </motion.p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Projects, 'projects');
