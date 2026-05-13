import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScroll } from './ScrollProvider';

const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'skills', title: 'Skills' },
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
  { id: 'achievements', title: 'Achievements' },
  { id: 'contact', title: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollTo } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`w-full flex items-center py-4 fixed top-0 z-50 transition-all duration-300 ${scrolled ? 'premium-glass border-b border-[#00e5ff]/20' : 'bg-transparent'}`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-6">
        <button 
          onClick={() => {
            setActive('');
            scrollTo('#hero');
          }}
          className="flex items-center gap-2 focus:outline-none"
        >
          <span className="text-white text-[18px] font-bold cursor-pointer flex font-mono text-glow-cyan uppercase">
            SS <span className="sm:block hidden">&nbsp;| System Admin</span>
          </span>
        </button>

        {/* Desktop Menu */}
        <ul className="list-none hidden sm:flex flex-row gap-8">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-[#00e5ff] text-glow-cyan" : "text-[#e0f7fa]/70"
              } hover:text-[#00e5ff] text-[13px] font-bold cursor-pointer transition-colors duration-200 font-mono uppercase tracking-widest`}
              onClick={() => {
                setActive(link.title);
                scrollTo(`#${link.id}`);
              }}
            >
              <span>[{link.title}]</span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <button 
            className="text-[#00e5ff] focus:outline-none" 
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`${!toggle ? 'hidden' : 'flex'} p-6 premium-glass absolute top-16 right-0 mx-4 my-2 min-w-[160px] z-10 border border-[#00e5ff]/30`}>
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? "text-[#00e5ff]" : "text-[#e0f7fa]"
                  } font-bold cursor-pointer text-[14px] font-mono uppercase w-full`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(link.title);
                    scrollTo(`#${link.id}`);
                  }}
                >
                  <span>{link.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
