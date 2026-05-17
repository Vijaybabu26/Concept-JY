import { motion } from 'framer-motion';
import {
  FaCogs,
  FaDatabase,
  FaJava,
  FaProjectDiagram,
  FaReact,
  FaServer
} from 'react-icons/fa'; // Updated icons for technical services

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
      title: 'Full Stack Java Development', 
      icon: <FaJava />, 
      desc: 'End-to-end scalable web applications built from the ground up using Java, Spring Boot, and ReactJS.' //
    },
    { 
      title: 'Backend Architecture', 
      icon: <FaServer />, 
      desc: 'Secure and high-performance server-side solutions utilizing Spring Boot, Servlets, and Hibernate.' //
    },
    { 
      title: 'Interactive Web Interfaces', 
      icon: <FaReact />, 
      desc: 'Responsive, modern front-end user interfaces developed with ReactJS, Bootstrap, and JavaScript.' //
    },
    { 
      title: 'Database Design & Integration', 
      icon: <FaDatabase />, 
      desc: 'Structuring, integrating, and managing complex data effectively using MySQL, Oracle, and PLSQL.' //
    },
    { 
      title: 'Custom Business Portals', 
      icon: <FaProjectDiagram />, 
      desc: 'Tailored platforms like KPI management dashboards and secure transaction web apps to streamline operations.' //
    },
    { 
      title: 'Maintenance & Optimization', 
      icon: <FaCogs />, 
      desc: 'Ongoing code optimization, bug fixing, and reliable support to keep your software running efficiently.' //
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#0E1324]">
      <div className="max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical Expertise to Build Your Vision</h2>
          <p className="text-brandAccent font-semibold text-lg mb-2">Robust Architecture. Scalable Solutions.</p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From interactive React front-ends to secure Java Spring Boot back-ends, I provide the end-to-end technical foundation needed to launch and grow your startup.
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

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mt-16 text-center">
          <a href="#contact" className="inline-block bg-white/5 border border-white/10 hover:border-brandAccent px-8 py-4 rounded-full text-white font-medium hover:bg-white/10 transition-all duration-300">
            Let's Discuss Your Project Requirements
          </a>
        </motion.div>
      </div>
    </section>
  );
}