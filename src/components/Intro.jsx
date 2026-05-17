import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import intro from '../images/intro.gif';

export default function Intro({ onComplete }) {
  const audioRef = useRef(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Automatically close the intro after 8.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 8500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Modern browsers block audio autoplay unless the user interacts with the page first.
  const handleInteraction = () => {
    if (!hasInteracted && audioRef.current) {
      audioRef.current.play().catch((e) => console.log("Audio play blocked", e));
      setHasInteracted(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-[#ED2324] flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={handleInteraction}
    >
      {/* Background Audio */}
      <audio ref={audioRef} loop>
        <source src="https://www.freesfx.co.uk/rx2/mp3s/2/1440_1258277866.mp3" type="audio/mpeg" />
      </audio>

      {/* Fading GIF Background using Framer Motion instead of jQuery/Canvas */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 8, ease: "linear" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${intro})` }}
      />

      {/* Font Injection */}
      <style>
        {`
          @font-face {
            font-family: 'BentonSansExtraCompBlack';
            /* Note: If hosting on HTTPS, you may need to download these fonts and serve them locally to avoid mixed-content warnings */
            src: url('http://sudocoda.com/fonts/bentonsansextracomp-black-webfont.woff') format('woff'),
                 url('http://sudocoda.com/fonts/bentonsansextracomp-black-webfont.ttf') format('truetype');
          }
        `}
      </style>

      {/* Marvel Text Logo */}
      <div 
        className="relative z-10 text-white border-2 border-white px-10 py-2 text-center font-bold tracking-tight shadow-2xl"
        style={{
          fontFamily: "'BentonSansExtraCompBlack', sans-serif",
          fontSize: "clamp(40px, 10vw, 100px)",
          transform: "scaleY(1.5)",
        }}
      >
        CONCEPT.JY
      </div>
      
      {/* Subtle helper text / Skip Button */}
      <div className="absolute bottom-10 flex flex-col items-center text-white/60 text-xs tracking-[0.2em] uppercase z-10">
        {!hasInteracted && <span className="mb-4 animate-pulse">Click anywhere for sound</span>}
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Prevents triggering the audio click
            onComplete();
          }} 
          className="px-4 py-2 border border-white/20 rounded-full hover:bg-white hover:text-[#ED2324] transition-colors duration-300"
        >
          Skip Intro
        </button>
      </div>
    </motion.div>
  );
}