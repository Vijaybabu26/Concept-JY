import { motion } from 'framer-motion';
import { FaHandshake, FaLaptopCode } from 'react-icons/fa';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-6 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brandPurple/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brandAccent/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
          
          {/* Collaboration Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-brandPurple/10 border border-brandPurple/20 text-brandPurple font-medium text-sm">
            <FaHandshake className="text-brandAccent" /> Open for Startup Collaboration
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Scalable Web Solutions by a <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brandAccent to-brandPurple">
              Full Stack Developer
            </span>
          </h1>
          
          <p className="text-lg text-gray-400 mb-6 max-w-lg">
            Looking for a technical partner to build interactive user interfaces and robust back-ends? I specialize in delivering efficient, reliable, and high-quality software solutions using Java, Spring Boot, and ReactJS.
          </p>

          {/* Startup Pitch Highlight Box */}
          <div className="p-5 mb-8 bg-white/5 border border-white/10 rounded-xl max-w-lg backdrop-blur-sm">
            <h3 className="text-white font-bold mb-2 flex items-center gap-2">
              💡 Have a groundbreaking idea?
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Let's build it together. I partner with visionaries to adopt and develop tech startups. Get premium full-stack development at ultra-low prices or at-cost rates. 
              <br />
              <span className="text-brandAccent text-xs mt-2 block italic">
                *Conditions apply (Subject to equity-share, revenue-share, or co-founder agreements).
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-white text-brandDark px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition text-center shadow-lg">
              Enquire Now — It's Free
            </a>
            <a href="#pitch" className="border border-brandAccent text-brandAccent px-8 py-3 rounded-full font-bold hover:bg-brandAccent/10 transition text-center">
              Pitch Your Idea
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8 }}
          className="hidden md:flex justify-center"
        >
          <div className="w-full h-[450px] bg-gradient-to-tr from-gray-800 to-gray-900 rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://images.jdmagicbox.com/quickquotes/images_main/royal-pattern-liquid-wall-paper-for-home-2220799651-62l1ggxu.jpg')] opacity-10 mix-blend-overlay"></div>
            
            <FaLaptopCode className="text-8xl text-brandPurple/50 mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500" />
            
            <div className="relative z-10 text-center px-8">
              <h4 className="text-xl font-bold text-white mb-2">Code Meets Business</h4>
              <p className="text-gray-400 text-sm">Providing scalable architecture and strategic development partnerships.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}