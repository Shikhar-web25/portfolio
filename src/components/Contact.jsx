import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail as Mail,
  FiLinkedin as Linkedin,
  FiGithub as Github,
} from "react-icons/fi";
import SectionWrapper from "./SectionWrapper";

const Contact = () => {
  const [focused, setFocused] = useState({});
  const [values, setValues] = useState({});

  const handleFocus = (field) => setFocused({ ...focused, [field]: true });
  const handleBlur = (field) => {
    if (!values[field]) {
      setFocused({ ...focused, [field]: false });
    }
  };
  const handleChange = (field, value) =>
    setValues({ ...values, [field]: value });

  const inputClasses = (field) =>
    `w-full bg-[#000b18]/70 border-b-2 border-[#00e5ff] border-opacity-30 focus:border-opacity-100 outline-none transition-all duration-300 pt-5 pb-0 px-2 text-[#00e5ff] font-mono placeholder:text-transparent focus:bg-[#000b18]/90 focus:shadow-[0_4px_10px_-2px_rgba(0,229,255,0.2)] ${focused[field] || values[field] ? "border-opacity-100" : ""}`;

  const labelClasses = (field) =>
    `absolute left-2 top-4 text-xs font-mono uppercase tracking-wider transition-all duration-300 pointer-events-none ${focused[field] || values[field] ? "top-[-10px] text-xs text-[#00e5ff] font-bold" : "text-gray-400"}`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">
          System Connection
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Contact.
        </h2>
      </motion.div>

      <div className="mt-10 flex flex-col md:flex-row gap-10">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 premium-glass p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 border border-[#00e5ff] opacity-10 pointer-events-none"></div>

          <div className="border-b border-[#00e5ff] border-opacity-20 pb-2 mb-6">
            <span className="text-glow-cyan font-mono uppercase text-sm">
              Send Message Payload
            </span>
          </div>

          <form
            action="https://formspree.io/f/mwvyzywo"
            method="POST"
            className="flex flex-col gap-6"
          >
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                onFocus={() => handleFocus("name")}
                onBlur={() => handleBlur("name")}
                onChange={(e) => handleChange("name", e.target.value)}
                className={inputClasses("name")}
                required
              />
              <label htmlFor="name" className={labelClasses("name")}>
                User Name
              </label>
            </div>

            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                onFocus={() => handleFocus("email")}
                onBlur={() => handleBlur("email")}
                onChange={(e) => handleChange("email", e.target.value)}
                className={inputClasses("email")}
                required
              />
              <label htmlFor="email" className={labelClasses("email")}>
                User Email
              </label>
            </div>

            <div className="relative">
              <textarea
                id="message"
                name="message"
                placeholder="Message"
                rows="4"
                onFocus={() => handleFocus("message")}
                onBlur={() => handleBlur("message")}
                onChange={(e) => handleChange("message", e.target.value)}
                className={`${inputClasses("message")} resize-none`}
                required
              />
              <label htmlFor="message" className={labelClasses("message")}>
                Message Content
              </label>
            </div>

            <button
              type="submit"
              className="bg-[#00e5ff] hover:bg-[#7c3aed] text-[#000511] hover:text-white border border-[#00e5ff] hover:border-[#7c3aed] font-mono text-xs uppercase font-bold tracking-widest py-3 px-8 transition-all duration-300 w-fit hover:scale-110 active:scale-90 hover:shadow-[0_0_30px_#7c3aed]"
            >
              Transmit Payload
            </button>
          </form>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-[0.75] flex flex-col justify-center gap-6"
        >
          <div className="premium-glass p-8 flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute inset-0 border border-[#7c3aed] opacity-10 pointer-events-none"></div>

            <div className="border-b border-[#00e5ff] border-opacity-20 pb-2 mb-2">
              <span className="text-glow-cyan font-mono uppercase text-sm">
                External Links
              </span>
            </div>

            <a
              href="mailto:example@email.com"
              className="relative z-20 flex items-center gap-4 text-[#e0f7fa] hover:text-[#00e5ff] transition-colors group"
            >
              <div className="bg-[#000b18] p-3 border border-[#00e5ff] border-opacity-30 group-hover:border-opacity-100 group-hover:shadow-[0_0_10px_#00e5ff] transition-all">
                <Mail size={18} />
              </div>
              <span className="font-mono text-sm uppercase tracking-wider">
                Email Address
              </span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="relative z-20 flex items-center gap-4 text-[#e0f7fa] hover:text-[#00e5ff] transition-colors group"
            >
              <div className="bg-[#000b18] p-3 border border-[#00e5ff] border-opacity-30 group-hover:border-opacity-100 group-hover:shadow-[0_0_10px_#00e5ff] transition-all">
                <Linkedin size={18} />
              </div>
              <span className="font-mono text-sm uppercase tracking-wider">
                LinkedIn Profile
              </span>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="relative z-20 flex items-center gap-4 text-[#e0f7fa] hover:text-[#00e5ff] transition-colors group"
            >
              <div className="bg-[#000b18] p-3 border border-[#00e5ff] border-opacity-30 group-hover:border-opacity-100 group-hover:shadow-[0_0_10px_#00e5ff] transition-all">
                <Github size={18} />
              </div>
              <span className="font-mono text-sm uppercase tracking-wider">
                GitHub Profile
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
