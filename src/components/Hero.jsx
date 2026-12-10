import { motion } from 'framer-motion';
import { FiGithub as Github, FiLinkedin as Linkedin } from 'react-icons/fi';
import { useScroll } from './ScrollProvider';

export default function Hero() {
  const { scrollTo } = useScroll();

  const title = 'Shikhar Sharma';
  const subtitle = 'Full-Stack Developer | Software Engineer | AI Enthusiast';

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.025, delayChildren: 0.4 * i },
    }),
  };

  const letterVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen mx-auto flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Cinematic Glowing Aura behind content */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7c3aed] rounded-full filter blur-[180px] opacity-25 -z-10 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#00e5ff] rounded-full filter blur-[120px] opacity-20 -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-center w-full z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="flex flex-col items-start text-left gap-4"
        >
          {/* System Tag */}
          <span className="text-[#00e5ff] font-mono text-sm uppercase tracking-widest font-bold text-glow-cyan">
            [ System Access Granted ]
          </span>

          {/* Main Title with Reveal */}
          <h1 className="font-sans font-black text-white lg:text-[68px] sm:text-[52px] text-[38px] lg:leading-[76px] leading-tight tracking-tight">
            {title}
          </h1>

          {/* Subtitle with Typing Effect */}
          <motion.div
            className="flex flex-wrap justify-start text-[#e0f7fa] text-lg sm:text-xl font-mono tracking-wide text-opacity-95"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {Array.from(subtitle).map((char, index) => (
              <motion.span key={index} variants={letterVariants}>
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="w-48 h-[2px] bg-gradient-to-r from-[#00e5ff] via-[#7c3aed] to-transparent my-1"></div>

          {/* Hero Introduction */}
          <p className="text-[#e0f7fa]/85 text-base max-w-xl leading-relaxed font-sans">
            Building intelligent, scalable, and user-focused digital experiences through software engineering.
          </p>

          {/* Primary & Profile CTA Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-3 w-full">
            <button
              type="button"
              onClick={() => scrollTo('#about')}
              className="relative inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-bold font-mono text-[#000511] uppercase tracking-widest transition-all duration-300 bg-[#00e5ff] hover:bg-transparent hover:text-[#00e5ff] hover:shadow-[0_0_25px_rgba(0,229,255,0.6)] focus:outline-none border border-[#00e5ff] cursor-pointer"
            >
              Enter the System
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="relative inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-bold font-mono text-white uppercase tracking-widest transition-all duration-300 bg-transparent border border-white/30 hover:border-[#7c3aed] hover:text-[#00e5ff] hover:shadow-[0_0_25px_rgba(124,58,237,0.4)] focus:outline-none cursor-pointer"
            >
              View Projects
            </button>
            <a
              href="https://github.com/Shikhar-web25"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold font-mono text-[#e0f7fa] uppercase tracking-wider transition-all duration-300 bg-[#000b18]/80 border border-[#00e5ff]/30 hover:border-[#00e5ff] hover:text-[#00e5ff] hover:shadow-[0_0_20px_rgba(0,229,255,0.3)]"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/shikhar-sharma-1268552b7"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold font-mono text-[#e0f7fa] uppercase tracking-wider transition-all duration-300 bg-[#000b18]/80 border border-[#7c3aed]/40 hover:border-[#7c3aed] hover:text-[#00e5ff] hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Content: Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute inset-0 bg-[#7c3aed] rounded-full filter blur-[100px] opacity-20 -z-10 pointer-events-none"></div>
          <img
            src="/shadow_monarch.png"
            alt="Shadow Monarch"
            className="w-full max-w-[360px] md:max-w-[420px] h-auto object-contain"
            style={{
              maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
          />
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="hidden sm:flex absolute bottom-6 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2 opacity-50 pointer-events-none">
        <span className="text-white font-mono text-xs uppercase tracking-widest">Scroll Down</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}
