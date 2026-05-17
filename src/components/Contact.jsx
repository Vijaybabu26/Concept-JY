import React, { useState } from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Contact() {
  // 1. Setup State for Form Data and Submission Status
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(''); // 'sending', 'success', 'error', or ''

  // 2. Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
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
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: "New Contact Inquiry from Concept.jy", // Subject of the email
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // Clear form
        
        // Reset success message after 5 seconds
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0E1324]">
      <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900 to-black p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brandPurple/20 rounded-full blur-[80px]"></div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">Let’s Build Something Amazing Together</h2>
          <p className="text-gray-400 mb-8">Ready to take your online presence to the next level? Drop a message and let's discuss your project.</p>
          
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Name" 
                className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition" 
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email" 
                className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition" 
              />
            </div>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4" 
              placeholder="Message" 
              className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brandAccent transition"
            ></textarea>
            
            <button 
              type="submit" 
              disabled={status === 'sending'}
              className="w-full bg-gradient-to-r from-brandAccent to-brandPurple py-4 rounded-lg font-bold text-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
            >
              {status === 'sending' ? (
                <span className="animate-pulse">Sending...</span>
              ) : (
                "Send Message"
              )}
            </button>

            {/* Status Messages */}
            {status === 'success' && (
              <p className="text-green-400 mt-4 font-medium">Message sent successfully! I'll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="text-red-400 mt-4 font-medium">Oops! Something went wrong. Please try again.</p>
            )}

          </form>
        </motion.div>
      </div>
    </section>
  );
}