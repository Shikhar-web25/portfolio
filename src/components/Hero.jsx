import { motion } from 'framer-motion';
import { useScroll } from './ScrollProvider';

export default function Hero() {
  const { scrollTo } = useScroll();

  const title = "Shikhar Sharma";
  const subtitle = "UI/UX-focused Mobile App Developer";

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.5 * i },
    }),
  };

  const letterVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <section id="hero" className="relative w-full h-screen mx-auto flex items-center justify-center overflow-hidden">
      
      {/* Cinematic Glowing Aura behind content */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7c3aed] rounded-full filter blur-[180px] opacity-25 -z-10"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#00e5ff] rounded-full filter blur-[120px] opacity-20 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-center w-full z-10">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-start text-left gap-4"
        >
          {/* Minimal Tag */}
          <span className="text-[#00e5ff] font-mono text-sm uppercase tracking-widest font-bold text-glow-cyan">
            System Access Granted
          </span>

          {/* Main Title with Reveal */}
          <h1 className="font-sans font-black text-white lg:text-[74px] sm:text-[54px] text-[40px] lg:leading-[80px] tracking-tight">
            {title}
          </h1>

          {/* Subtitle with Typing Effect */}
          <motion.div
            className="flex flex-wrap justify-start text-white text-xl sm:text-2xl font-light tracking-wide text-opacity-90"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {Array.from(subtitle).map((char, index) => (
              <motion.span key={index} variants={letterVariants}>
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="w-40 h-[2px] bg-gradient-to-r from-[#00e5ff] to-transparent my-2"></div>

          {/* Quote */}
          <p className="text-[#e0f7fa] text-opacity-70 text-base max-w-lg leading-relaxed font-light italic">
            "The system uses me, and I use the system."
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo('#about')}
              className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-[#000511] uppercase tracking-widest transition-all duration-300 bg-[#00e5ff] hover:bg-transparent hover:text-[#00e5ff] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] focus:outline-none border border-[#00e5ff]"
            >
              Enter the System
            </button>
            <button
              onClick={() => scrollTo('#projects')}
              className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-white uppercase tracking-widest transition-all duration-300 bg-transparent border border-white border-opacity-30 hover:border-[#7c3aed] hover:text-[#7c3aed] hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] focus:outline-none"
            >
              View Projects
            </button>
          </div>
        </motion.div>

        {/* Right Content: Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute inset-0 bg-[#7c3aed] rounded-full filter blur-[100px] opacity-20 -z-10"></div>
          <img 
            src="/shadow_monarch.png" 
            alt="Shadow Monarch" 
            className="w-full max-w-[400px] h-auto object-contain"
            style={{
              maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              mixBlendMode: 'screen'
            }}
          />
        </motion.div>

      </div>

      {/* Subtle Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-white font-mono text-xs uppercase tracking-widest">Scroll Down</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}
