import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { X } from 'lucide-react';
import { LazyImage } from '../ui/LazyImage';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1583391733958-d25e6112cb9e?q=80&w=1000&auto=format&fit=crop', category: 'Sarees' },
  { src: 'https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=1000&auto=format&fit=crop', category: 'Mens Fashion' },
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop', category: 'Womens Wear' },
  { src: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=1000&auto=format&fit=crop', category: 'Kids Fashion' },
  { src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop', category: 'Gym Wear' },
  { src: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop', category: 'Accessories' },
  { src: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?q=80&w=1000&auto=format&fit=crop', category: 'Jeans' },
];

export const Gallery: React.FC = memo(() => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-black/75">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Fashion Gallery" 
          subtitle="A glimpse into our luxurious collections across all categories."
          dark
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl group cursor-pointer break-inside-avoid border border-white/5 hover:border-[#C9A227]/60 hover:shadow-[0_15px_40px_-10px_rgba(201,162,39,0.3)] transition-all duration-500"
              onClick={() => setSelectedImage(img.src)}
            >
              <LazyImage 
                src={img.src} 
                alt={img.category} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-cinzel text-lg md:text-xl tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <button 
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white/70 hover:text-luxury-gold transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

Gallery.displayName = 'Gallery';
