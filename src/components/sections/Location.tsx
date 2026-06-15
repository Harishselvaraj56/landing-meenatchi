import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MapPin, Navigation } from 'lucide-react';

export const Location: React.FC = () => {
  return (
    <section className="py-24 relative bg-[#141414]/75 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Visit Our Store" 
          subtitle="Experience the luxury of Sri Meenatchi Textiles in person."
        />

        <div className="flex flex-col lg:flex-row gap-0 items-stretch bg-luxury-card rounded-3xl overflow-hidden shadow-2xl border border-white/5 max-w-6xl mx-auto">
          {/* Details Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 p-8 md:p-12 flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 blur-[80px] rounded-full pointer-events-none" />
            
            <h3 className="font-cinzel text-3xl font-bold text-white mb-6">
              Sri Meenatchi Textiles
            </h3>
            
            <div className="flex items-start gap-4 mb-8">
              <MapPin className="w-6 h-6 text-luxury-gold shrink-0 mt-1 animate-bounce" />
              <p className="text-gray-300 text-lg font-light leading-relaxed">
                Rayagiri, Tenkasi District,<br />
                Tamil Nadu, India<br />
                PIN: 627764
              </p>
            </div>
            
            <p className="text-gray-400 mb-10 italic font-light">
              "A premium fashion destination in the heart of Rayagiri."
            </p>

            <a 
              href="https://www.google.com/maps/place/Rayagiri,+Tamil+Nadu+627764/@9.3028461,77.4451361,21z" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="lg" className="w-full bg-luxury-gold hover:bg-luxury-gold/80 text-luxury-dark hover:shadow-[0_0_20px_rgba(201,162,39,0.4)]" icon={<Navigation className="w-5 h-5" />}>
                Get Directions
              </Button>
            </a>
          </motion.div>

          {/* Map Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-3/5 h-[400px] lg:h-auto relative"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15730.086431976077!2d77.441113!3d9.303372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b069340d1b05479%3A0x80ae93151457ea45!2sRayagiri%2C%20Tamil%20Nadu%20627764!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
