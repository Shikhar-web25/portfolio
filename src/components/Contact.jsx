import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail as Mail,
  FiLinkedin as Linkedin,
  FiGithub as Github,
} from 'react-icons/fi';
import SectionWrapper from './SectionWrapper';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mwvyzywo';

const Contact = () => {
  const [focused, setFocused] = useState({});
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleFocus = (field) => setFocused((prev) => ({ ...prev, [field]: true }));
  const handleBlur = (field) => {
    if (!values[field]) {
      setFocused((prev) => ({ ...prev, [field]: false }));
    }
  };
  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const validateForm = () => {
    if (!values.name.trim()) {
      return 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }

    setStatus({ type: 'submitting', message: 'Transmitting payload...' });
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Payload transmitted successfully. Thank you for reaching out!',
        });
        setValues({ name: '', email: '', message: '' });
        setFocused({});
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus({
          type: 'error',
          message:
            data?.errors?.[0]?.message ||
            'Transmission failed. Please email sshikhar2005@gmail.com directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error during transmission. Please email sshikhar2005@gmail.com directly.',
      });
    }
  };

  const inputClasses = (field) =>
    `w-full bg-[#000b18]/70 border-b-2 border-[#00e5ff]/30 focus:border-[#00e5ff] outline-none transition-all duration-300 pt-6 pb-2 px-2 text-[#e0f7fa] font-mono text-sm placeholder:text-transparent focus:bg-[#000b18]/90 focus:shadow-[0_4px_10px_-2px_rgba(0,229,255,0.2)] ${
      focused[field] || values[field] ? 'border-[#00e5ff]' : ''
    }`;

  const labelClasses = (field) =>
    `absolute left-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 pointer-events-none ${
      focused[field] || values[field]
        ? 'top-1 text-[10px] text-[#00e5ff] font-bold'
        : 'top-5 text-gray-400'
    }`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="system-title sm:text-[18px] text-[14px]">
          System Connection
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] uppercase font-mono">
          Contact.
        </h2>
      </motion.div>

      <div className="mt-10 flex flex-col lg:flex-row gap-10">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex-1 premium-glass p-6 sm:p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 border border-[#00e5ff]/15 pointer-events-none"></div>

          <div className="border-b border-[#00e5ff]/20 pb-3 mb-6">
            <span className="text-glow-cyan font-mono uppercase text-sm">
              Send Message Payload
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={values.name}
                placeholder="Name"
                onFocus={() => handleFocus('name')}
                onBlur={() => handleBlur('name')}
                onChange={(e) => handleChange('name', e.target.value)}
                className={inputClasses('name')}
                required
              />
              <label htmlFor="name" className={labelClasses('name')}>
                User Name
              </label>
            </div>

            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={values.email}
                placeholder="Email"
                onFocus={() => handleFocus('email')}
                onBlur={() => handleBlur('email')}
                onChange={(e) => handleChange('email', e.target.value)}
                className={inputClasses('email')}
                required
              />
              <label htmlFor="email" className={labelClasses('email')}>
                User Email
              </label>
            </div>

            <div className="relative">
              <textarea
                id="message"
                name="message"
                value={values.message}
                placeholder="Message"
                rows="4"
                onFocus={() => handleFocus('message')}
                onBlur={() => handleBlur('message')}
                onChange={(e) => handleChange('message', e.target.value)}
                className={`${inputClasses('message')} resize-none`}
                required
              />
              <label htmlFor="message" className={labelClasses('message')}>
                Message Content
              </label>
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`px-4 py-3 border font-mono text-xs ${
                  status.type === 'error'
                    ? 'border-[#ff3366]/60 bg-[#ff3366]/10 text-[#ff8fa3]'
                    : status.type === 'success'
                    ? 'border-[#00e5ff]/60 bg-[#00e5ff]/10 text-[#00e5ff]'
                    : 'border-[#7c3aed]/60 bg-[#7c3aed]/10 text-[#e0f7fa]'
                }`}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="bg-[#00e5ff] hover:bg-[#7c3aed] disabled:opacity-60 disabled:cursor-not-allowed text-[#000511] hover:text-white border border-[#00e5ff] hover:border-[#7c3aed] font-mono text-xs uppercase font-bold tracking-widest py-3 px-8 transition-all duration-300 w-fit hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] cursor-pointer"
            >
              {status.type === 'submitting' ? 'Transmitting...' : 'Transmit Payload'}
            </button>
          </form>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:w-[380px] flex flex-col justify-center gap-6"
        >
          <div className="premium-glass p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute inset-0 border border-[#7c3aed]/20 pointer-events-none"></div>

            <div className="border-b border-[#00e5ff]/20 pb-3">
              <span className="text-glow-cyan font-mono uppercase text-sm">
                External Links
              </span>
            </div>

            <a
              href="mailto:sshikhar2005@gmail.com"
              className="relative z-20 flex items-center gap-4 text-[#e0f7fa] hover:text-[#00e5ff] transition-colors group"
            >
              <div className="bg-[#000b18] p-3 border border-[#00e5ff]/30 group-hover:border-[#00e5ff] group-hover:shadow-[0_0_10px_#00e5ff] transition-all shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#00e5ff]/70 block">
                  Email
                </span>
                <span className="font-mono text-sm truncate block">
                  sshikhar2005@gmail.com
                </span>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/shikhar-sharma-1268552b7"
              target="_blank"
              rel="noreferrer"
              className="relative z-20 flex items-center gap-4 text-[#e0f7fa] hover:text-[#00e5ff] transition-colors group"
            >
              <div className="bg-[#000b18] p-3 border border-[#00e5ff]/30 group-hover:border-[#00e5ff] group-hover:shadow-[0_0_10px_#00e5ff] transition-all shrink-0">
                <Linkedin size={18} />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#00e5ff]/70 block">
                  LinkedIn
                </span>
                <span className="font-mono text-sm truncate block">
                  shikhar-sharma-1268552b7
                </span>
              </div>
            </a>

            <a
              href="https://github.com/Shikhar-web25"
              target="_blank"
              rel="noreferrer"
              className="relative z-20 flex items-center gap-4 text-[#e0f7fa] hover:text-[#00e5ff] transition-colors group"
            >
              <div className="bg-[#000b18] p-3 border border-[#00e5ff]/30 group-hover:border-[#00e5ff] group-hover:shadow-[0_0_10px_#00e5ff] transition-all shrink-0">
                <Github size={18} />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#00e5ff]/70 block">
                  GitHub
                </span>
                <span className="font-mono text-sm truncate block">
                  Shikhar-web25
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, 'contact');
