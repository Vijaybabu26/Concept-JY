import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function About() {
  const skills = [
    { skill: 'React.js / JavaScript', level: '90%' },
    { skill: 'Python / Backend', level: '85%' },
    { skill: 'UI/UX', level: '95%' }
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2 className="text-4xl font-bold mb-6">Hi, I'm Vijay Babu</h2>
          <p className="text-gray-400 mb-6 text-lg">
            Founder of Concept.jy and a passionate Full Stack Developer. With a strong foundation in Python, React, and modern web architecture, I help businesses scale by building scalable, responsive, and visually stunning digital products.
          </p>
          <div className="space-y-4 mt-8">
            {['Direct Developer Support', 'Clean & Maintainable Code', 'SEO Optimized Structure'].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 text-gray-300">
                <FaCheckCircle className="text-brandAccent" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-6">
          {skills.map((item, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <div className="flex justify-between mb-2">
                <span className="font-medium">{item.skill}</span>
                <span className="text-brandPurple">{item.level}</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: item.level }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="bg-gradient-to-r from-brandAccent to-brandPurple h-2 rounded-full"
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}