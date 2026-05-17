import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import vijay from '../images/vijay.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Team() {
  // Employee Data
  const teamMembers = [
    {
      name: 'Vijay Babu',
      role: 'Founder & Lead Full Stack Developer',
      image: vijay, // Placeholder avatar
      bio: 'Architecting scalable web applications and driving the technical vision for Concept.jy.',
      socials: { linkedin: '#', github: '#', twitter: '#' }
    },
    {
      name: 'Priya Sharma',
      role: 'UI/UX Lead Designer',
      image: 'https://i.pravatar.cc/300?img=5',
      bio: 'Crafting pixel-perfect, highly converting user interfaces and premium digital experiences.',
      socials: { linkedin: '#', github: '#', twitter: '#' }
    },
    {
      name: 'Rahul Reddy',
      role: 'Frontend Engineer',
      image: 'https://i.pravatar.cc/300?img=15',
      bio: 'Specializing in React.js and Framer Motion to bring static designs to life with smooth animations.',
      socials: { linkedin: '#', github: '#', twitter: '#' }
    }
  ];

  return (
    <section id="team" className="py-24 px-6 bg-brandDark">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInUp} 
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Meet The Experts</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A dedicated team of developers and designers committed to transforming your ideas into powerful digital realities.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index} 
              variants={fadeInUp} 
              className="bg-[#0E1324] rounded-2xl border border-white/5 p-6 hover:border-brandPurple/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Background Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-brandPurple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              {/* Profile Image */}
              <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-brandAccent transition-colors duration-300">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                />
              </div>

              {/* Employee Info */}
              <div className="text-center relative z-10">
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <p className="text-brandAccent font-medium text-sm mb-4">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex justify-center space-x-4 border-t border-white/10 pt-6">
                  <a href={member.socials.linkedin} className="text-gray-500 hover:text-brandAccent transition-colors">
                    <FaLinkedin size={20} />
                  </a>
                  <a href={member.socials.github} className="text-gray-500 hover:text-white transition-colors">
                    <FaGithub size={20} />
                  </a>
                  <a href={member.socials.twitter} className="text-gray-500 hover:text-brandPurple transition-colors">
                    <FaTwitter size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}