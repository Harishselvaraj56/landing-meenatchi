import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MessageCircle, PhoneCall, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative bg-[#141414]/75 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="We are here to assist you. Reach out to us for any queries about our collections or store."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            animate={{ y: [0, -5, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-luxury-card p-8 rounded-2xl text-center border border-white/5 hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group"
          >
            <div className="w-16 h-16 mx-auto bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-green-500/20 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="font-cinzel text-2xl font-bold text-white mb-2">WhatsApp</h3>
            <p className="text-gray-400 mb-6 font-light">Chat with our support team instantly.</p>
            <p className="text-lg font-medium text-white mb-6">7010325350</p>
            <a href="https://wa.me/917010325350" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)] animate-pulse-slow">
                Chat on WhatsApp
              </Button>
            </a>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            animate={{ y: [0, -5, 0] }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="bg-luxury-card p-8 rounded-2xl text-center border border-white/5 hover:border-luxury-gold/50 hover:shadow-[0_0_30px_rgba(201,162,39,0.15)] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group"
          >
            <div className="w-16 h-16 mx-auto bg-luxury-gold/10 text-luxury-gold rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-luxury-gold/20 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
              <PhoneCall className="w-8 h-8" />
            </div>
            <h3 className="font-cinzel text-2xl font-bold text-white mb-2">Call Us</h3>
            <p className="text-gray-400 mb-6 font-light">Speak directly with our store staff.</p>
            <p className="text-lg font-medium text-white mb-6">7010325350</p>
            <a href="tel:+917010325350">
              <Button className="w-full bg-luxury-gold hover:bg-luxury-gold/80 text-luxury-dark shadow-[0_0_15px_rgba(201,162,39,0.3)]">
                Call Now
              </Button>
            </a>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            animate={{ y: [0, -5, 0] }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="bg-luxury-card p-8 rounded-2xl text-center border border-white/5 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group"
          >
            <div className="w-16 h-16 mx-auto bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="font-cinzel text-2xl font-bold text-white mb-2">Email</h3>
            <p className="text-gray-400 mb-6 font-light">Send us an email for bulk queries.</p>
            <p className="text-sm font-medium text-white mb-6 truncate" title="harishselvaraj56@gmail.com">
              harishselvaraj56@gmail.com
            </p>
            <a href="mailto:harishselvaraj56@gmail.com">
              <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                Send Email
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
