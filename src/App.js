import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

// Component Imports
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Team from './components/Team'; // <-- 1. Import the Team component here

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showIntro]);

  return (
    <>
      <AnimatePresence>
        {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <div className="bg-brandDark text-white min-h-screen font-sans selection:bg-brandPurple selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <About />
          <Team /> {/* <-- 2. Add the Team component right here */}
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}