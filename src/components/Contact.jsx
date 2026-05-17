import { motion } from 'framer-motion';
import { useState } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'Startup Collaboration / Equity',
    projectStage: 'Idea / Brainstorming',
    budget: 'Not Sure Yet',
    timeline: 'Flexible',
    message: '',
    techRequirements: ''
  });
  const [status, setStatus] = useState(''); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setStatus('sending');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // REPLACE THIS KEY with your actual Web3Forms key
          access_key: "9cbc9bec-0f09-46b4-840a-6d6dc7819d5d", 
          subject: `Concept.jy Project Brief: ${formData.inquiryType} from ${formData.name}`,
          ...formData 
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ 
          name: '', email: '', phone: '', company: '', 
          inquiryType: 'Startup Collaboration / Equity', 
          projectStage: 'Idea / Brainstorming',
          budget: 'Not Sure Yet', timeline: 'Flexible',
          message: '', techRequirements: '' 
        }); 
        setTimeout(() => setStatus(''), 7000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    /* Changed padding to scale down gracefully on mobile (py-16 vs py-24) */
    <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 w-full bg-[#0E1324] flex justify-center overflow-hidden">
      
      {/* Adjusted padding (p-6 to md:p-14) so it doesn't choke small screens */}
      <div className="w-full max-w-5xl bg-gradient-to-br from-gray-900 to-black p-6 sm:p-10 md:p-14 rounded-3xl border border-white/10 shadow-2xl relative">
        
        {/* Background Glows - Tucked further into corners so they don't cause horizontal scrolling on mobile */}
        <div className="absolute -top-10 -right-10 w-64 h-64 md:w-96 md:h-96 bg-brandPurple/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 md:w-96 md:h-96 bg-brandAccent/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative z-10 w-full">
          
          <div className="text-center mb-10 md:mb-12 px-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white tracking-tight">Project Discovery Brief</h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Please provide as much detail as possible. This helps me understand your vision, assess technical feasibility, and prepare for our introductory call.
            </p>
          </div>
          
          {/* Form wrapper takes up full width of its parent */}
          <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto space-y-8 md:space-y-10 text-left">
            
            {/* Section 1: Contact Details */}
            <div className="bg-gray-800/30 p-5 md:p-8 rounded-2xl border border-white/5 shadow-inner">
              <h3 className="text-lg md:text-xl font-semibold text-white mb-5 border-b border-white/10 pb-3">1. Contact Details</h3>
              {/* Used gap-y-6 and gap-x-5 to give better vertical breathing room on mobile when items stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-5">
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition" />
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Work Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition" />
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Phone Number (Optional)</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition" />
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Company / Startup Name</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange}
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition" />
                </div>
              </div>
            </div>

            {/* Section 2: Project Overview */}
            <div className="bg-gray-800/30 p-5 md:p-8 rounded-2xl border border-white/5 shadow-inner">
              <h3 className="text-lg md:text-xl font-semibold text-white mb-5 border-b border-white/10 pb-3">2. Project Scope</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-5">
                <div className="w-full flex flex-col">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Primary Goal *</label>
                  <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} required
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition appearance-none cursor-pointer">
                    <option value="Startup Collaboration / Equity">Startup Collaboration / Technical Partner</option>
                    <option value="MVP Development">Custom MVP Development</option>
                    <option value="Full Stack Enterprise App">Full Stack Enterprise App</option>
                    <option value="Backend / DB Architecture">Backend & DB Architecture</option>
                  </select>
                </div>
                <div className="w-full flex flex-col">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Current Stage *</label>
                  <select name="projectStage" value={formData.projectStage} onChange={handleChange} required
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition appearance-none cursor-pointer">
                    <option value="Idea / Brainstorming">Idea / Brainstorming</option>
                    <option value="Designs Ready">Wireframes / Designs Ready</option>
                    <option value="Replacing Existing System">Replacing an Existing System</option>
                    <option value="Scaling Existing Product">Scaling an Existing Product</option>
                  </select>
                </div>
                <div className="w-full flex flex-col">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Estimated Budget *</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} required
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition appearance-none cursor-pointer">
                    <option value="Not Sure Yet">Not Sure Yet / Need Consultation</option>
                    <option value="Under ₹50,000">Under ₹50,000</option>
                    <option value="₹50,000 - ₹1,50,000">₹50,000 - ₹1,50,000</option>
                    <option value="₹1,50,000+">₹1,50,000+</option>
                    <option value="Equity / Co-Founder Model">Equity / Co-Founder Model</option>
                  </select>
                </div>
                <div className="w-full flex flex-col">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Expected Timeline *</label>
                  <select name="timeline" value={formData.timeline} onChange={handleChange} required
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition appearance-none cursor-pointer">
                    <option value="Flexible">Flexible / No strict deadline</option>
                    <option value="1-2 Months">1 - 2 Months (Fast Track)</option>
                    <option value="3-6 Months">3 - 6 Months</option>
                    <option value="Ongoing Partnership">Ongoing Partnership</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: The Deep Dive */}
            <div className="bg-gray-800/30 p-5 md:p-8 rounded-2xl border border-white/5 shadow-inner">
              <h3 className="text-lg md:text-xl font-semibold text-white mb-5 border-b border-white/10 pb-3">3. The Details</h3>
              <div className="space-y-6">
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Tell me about your project or startup idea *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" 
                    placeholder="What problem are you solving? Who is your target audience? What are the core features?" 
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition resize-y"></textarea>
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Any specific technical requirements? (Optional)</label>
                  <textarea name="techRequirements" value={formData.techRequirements} onChange={handleChange} rows="3" 
                    placeholder="e.g., Must use Java Spring Boot, needs Oracle database integration, requires React front-end..." 
                    className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition resize-y"></textarea>
                </div>
              </div>
            </div>
            
            <button 
              type="submit" disabled={status === 'sending'}
              className="w-full bg-gradient-to-r from-brandAccent to-brandPurple py-4 md:py-5 rounded-xl font-bold text-lg md:text-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center shadow-lg mt-8"
            >
              {status === 'sending' ? (
                <span className="animate-pulse">Submitting Project Brief...</span>
              ) : (
                "Submit Project Brief"
              )}
            </button>

            {/* Status Messages */}
            {status === 'success' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-green-400 mt-6 font-medium text-center text-sm md:text-base bg-green-400/10 py-4 px-2 rounded-xl border border-green-400/20">
                ✅ Project Brief received successfully! I will review your details and reach out within 24-48 hours.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 mt-6 font-medium text-center text-sm md:text-base bg-red-400/10 py-4 px-2 rounded-xl border border-red-400/20">
                ❌ Oops! Something went wrong. Please check your connection and try again.
              </motion.div>
            )}

          </form>
        </motion.div>
      </div>
    </section>
  );
}