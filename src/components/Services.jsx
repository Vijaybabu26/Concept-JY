import { motion } from 'framer-motion';
import {
  FaChartLine,
  FaCode,
  FaFileImage,
  FaMobileAlt,
  FaServer,
  FaTools
} from 'react-icons/fa'; // Added new icons for the expanded services

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Services() {
  const servicesList = [
    { 
      title: 'Business Websites', 
      icon: <FaMobileAlt />, 
      desc: 'Stunning, mobile-friendly websites that build trust and convert visitors into paying customers.' 
    },
    { 
      title: 'Digital Brochures & Flyers', 
      icon: <FaFileImage />, 
      desc: 'Eye-catching digital promotional materials to share on WhatsApp, social media, or email.' 
    },
    { 
      title: 'SEO & Google Ranking', 
      icon: <FaChartLine />, 
      desc: 'Optimize your online presence so local customers can easily find your business on Google.' 
    },
    { 
      title: 'Full Stack Solutions', 
      icon: <FaServer />, 
      desc: 'Complete custom applications, portals, and databases tailored to run your business operations smoothly.' 
    },
    { 
      title: 'React Web Apps', 
      icon: <FaCode />, 
      desc: 'High-performance, modern user interfaces built with React.js for a premium customer experience.' 
    },
    { 
      title: 'Maintenance & Support', 
      icon: <FaTools />, 
      desc: 'Ongoing bug fixing, updates, and reliable support so you can focus on running your business.' 
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#0E1324]">
      <div className="max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need to Grow Online</h2>
          <p className="text-brandAccent font-semibold text-lg mb-2">Premium Quality. Affordable Pricing.</p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From modern business websites and marketing brochures to custom full-stack web applications, I provide end-to-end digital services tailored for your budget.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
        >
          {servicesList.map((srv, index) => (
            <motion.div key={index} variants={fadeInUp} className="bg-brandDark p-8 rounded-2xl border border-white/5 hover:border-brandPurple/50 transition duration-300 hover:-translate-y-2 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-brandPurple/10 flex items-center justify-center text-brandPurple text-2xl mb-6 group-hover:scale-110 transition">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
              <p className="text-gray-400 leading-relaxed">{srv.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Optional Call to Action to reinforce affordability */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mt-16 text-center">
          <a href="#contact" className="inline-block bg-white/5 border border-white/10 hover:border-brandAccent px-8 py-4 rounded-full text-white font-medium hover:bg-white/10 transition-all duration-300">
            Get a Free Quote for Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}