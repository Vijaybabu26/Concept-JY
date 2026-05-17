import { motion } from 'framer-motion';
import { FaCheckCircle, FaCode, FaUserTie } from 'react-icons/fa';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
};

export default function About() {
  // Grouped technical skills for progress bar graphs
  const techSkills = [
    { skill: 'Java', level: '95%' },
    { skill: 'Spring Boot & Hibernate', level: '90%' },
    { skill: 'React JS', level: '85%' },
    { skill: 'Servlets & JSP', level: '90%' },
    { skill: 'JavaScript & JQuery', level: '85%' },
    { skill: 'HTML, CSS & Bootstrap', level: '95%' },
    { skill: 'MySQL, Oracle & PLSQL', level: '85%' },
    { skill: 'Django (Python)', level: '75%' }
  ];

  // Professional traits remain as badges for visual contrast
  const softSkills = [
    'Decision Making', 'Time Management', 'Planned & Organized',
    'Quick Learner', 'Flexibility', 'Commitment & Dedication'
  ];

  return (
    <section id="about" className="py-24 px-6 bg-brandDark">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        
        {/* Left Column: Bio & Core Value Proposition */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="sticky top-24">
          <h2 className="text-4xl font-bold mb-6">Hi, I'm Ponnada Vijay Babu</h2>
          <p className="text-gray-400 mb-6 text-lg leading-relaxed">
            I am a Full Stack Java Developer eager to partner with visionaries to build efficient, reliable, and high-quality software solutions. By combining robust backend architecture with interactive front-end user interfaces, I help businesses and startups scale effectively.
          </p>
          <div className="space-y-4 mt-8 mb-12">
            {['Scalable Web Architecture', 'End-to-End Full Stack Solutions', 'Reliable & Efficient Delivery'].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 text-gray-300">
                <FaCheckCircle className="text-brandAccent" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>

          {/* Professional Traits Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-white">
              <FaUserTie className="text-brandAccent" /> Professional Traits
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <motion.div 
                  key={index} 
                  variants={badgeVariants}
                  className="px-4 py-2 bg-brandAccent/10 border border-brandAccent/20 rounded-full text-sm font-medium text-brandAccent hover:bg-brandAccent/20 transition-all cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Technical Skill Graphs (Progress Bars) */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="bg-[#0E1324] p-8 rounded-2xl border border-white/5 shadow-xl">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 text-white">
            <FaCode className="text-brandPurple" /> Technical Arsenal
          </h3>
          
          <div className="space-y-6">
            {techSkills.map((item, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-300">{item.skill}</span>
                  <span className="text-brandPurple font-semibold">{item.level}</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: item.level }}
                    transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                    className="bg-gradient-to-r from-brandAccent to-brandPurple h-full rounded-full relative"
                  >
                    {/* Optional: Adds a subtle shine effect to the bar */}
                    <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20 w-full h-full transform -skew-x-12 translate-x-full"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}