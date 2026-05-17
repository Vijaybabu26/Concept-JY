import { motion } from 'framer-motion';
import { FaLaptopCode } from 'react-icons/fa'; // Swapped to a more business-friendly icon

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
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Grow Your Business With <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brandAccent to-brandPurple">
              Affordable Digital Solutions
            </span>
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-lg">
            Need a professional website or digital brochures to attract more customers? I build high-quality digital promotions tailored for small businesses at prices that make sense. Just inquire, compare, and decide!
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-white text-brandDark px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition text-center">
              Enquire Now — It's Free
            </a>
            <a href="#portfolio" className="border border-white/20 px-8 py-3 rounded-full font-bold hover:bg-white/10 transition text-center">
              See My Work
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8 }}
          className="hidden md:flex justify-center"
        >
          <div className="w-full h-[400px] bg-gradient-to-tr from-gray-800 to-gray-900 rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.jdmagicbox.com/quickquotes/images_main/royal-pattern-liquid-wall-paper-for-home-2220799651-62l1ggxu.jpg')] opacity-10"></div>
            {/* Using a laptop icon feels more related to "websites" for small business owners */}
            <FaLaptopCode className="text-9xl text-brandPurple/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}