import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi'; // Modern icons for the menu

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a dynamic shadow/background when the user scrolls down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 top-0 transition-all duration-300 ${
        scrolled 
          ? 'bg-brandDark/95 backdrop-blur-lg border-b border-white/10 shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO */}
        <div className="text-2xl font-extrabold tracking-tighter cursor-pointer relative group">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brandAccent to-brandPurple">
            Concept.jy
          </span>
          {/* Subtle glow effect on hover */}
          <div className="absolute -inset-2 bg-gradient-to-r from-brandAccent to-brandPurple blur-lg opacity-0 group-hover:opacity-30 transition duration-500 rounded-full -z-10"></div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="relative group hover:text-white transition-colors duration-300 py-2"
            >
              {link.name}
              {/* Animated underline effect */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-brandAccent to-brandPurple transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          ))}
          
          {/* Enhanced CTA Button */}
          <button className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-semibold text-white rounded-full group bg-gradient-to-br from-brandAccent to-brandPurple hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all duration-300">
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
            <span className="relative">Hire Me</span>
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white focus:outline-none p-2 rounded-md bg-white/5 border border-white/10"
          >
            {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION MENU (Animated with Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#0B0F19] border-b border-white/10 shadow-2xl md:hidden flex flex-col"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-all font-medium text-lg border border-transparent hover:border-white/10"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full mt-4 bg-gradient-to-r from-brandAccent to-brandPurple py-3.5 rounded-xl font-bold text-white shadow-lg hover:opacity-90 transition-opacity">
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}