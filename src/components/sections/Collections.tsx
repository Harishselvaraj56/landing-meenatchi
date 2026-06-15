import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { LazyImage } from '../ui/LazyImage';
import { RotatingWhatsAppButton } from '../ui/RotatingWhatsAppButton';

import mensWearImg from '../../assets/collections/mens-wear.jpg';
import womensWearImg from '../../assets/collections/womens-wear.jpg';
import kidsWearImg from '../../assets/collections/kids-wear.jpg';
import gymWearImg from '../../assets/collections/gym-wear.jpg';
import sareesImg from '../../assets/collections/sarees.jpg';
import kurtisImg from '../../assets/collections/kurtis.jpg';
import jeansImg from '../../assets/collections/jeans.jpg';
import shirtsImg from '../../assets/collections/shirts.jpg';
import accessoriesImg from '../../assets/collections/accessories.jpg';

const collections = [
  { title: "Men's Wear", image: mensWearImg },
  { title: "Women's Wear", image: womensWearImg },
  { title: "Kids Wear", image: kidsWearImg },
  { title: "Gym Wear", image: gymWearImg },
  { title: "Sarees", image: sareesImg },
  { title: "Kurtis", image: kurtisImg },
  { title: "Jeans", image: jeansImg },
  { title: "Shirts", image: shirtsImg },
  { title: "Accessories", image: accessoriesImg },
];

export const Collections: React.FC = () => {
  return (
    <section id="collections" className="py-24 relative bg-[#141414]/75">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Curated Collections" 
          subtitle="Explore our comprehensive range of fashion, tailored to match your unique style."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.map((item, index) => (
            <CollectionCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CollectionCard = ({ item, index }: { item: { title: string; image: string }, index: number }) => {
  // Determine specific message format
  let categoryName = item.title;
  if (categoryName.endsWith('s') && !categoryName.includes('Wear') && categoryName !== 'Accessories') {
    categoryName = categoryName.slice(0, -1); // e.g. Sarees -> Saree, Kurtis -> Kurti, Jeans -> Jean
    if (item.title === 'Jeans') categoryName = 'Jeans'; // Keeping Jeans as Jeans is better grammar
  }
  
  const message = `Hello Sri Meenatchi Textiles, I would like to enquire about your ${categoryName} collection. Please share the latest designs and pricing.`;
  const whatsappUrl = `https://wa.me/917010325350?text=${encodeURIComponent(message)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group flex flex-col"
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full"
      >
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block relative h-[400px] md:h-[450px] w-full cursor-pointer rounded-2xl overflow-hidden bg-[#141414] border border-white/5 hover:border-[#C9A227]/60 hover:-translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] will-change-transform group-hover:shadow-[0_20px_50px_-12px_rgba(201,162,39,0.35)]"
        >
          {/* Shine Sweep */}
          <div className="absolute inset-0 z-20 pointer-events-none w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:translate-x-[50%] transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]" />

        <LazyImage 
           src={item.image} 
           alt={item.title} 
           wrapperClassName="absolute inset-0 w-full h-full"
           className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110 opacity-80 group-hover:opacity-100 will-change-transform"
        />
        
        {/* Optimized Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
        
        <div className="absolute bottom-0 left-0 w-full p-5 md:p-8 flex flex-col justify-end h-full">
          <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] will-change-transform">
            <h3 className="text-2xl md:text-3xl font-cinzel font-bold text-white mb-2 drop-shadow-md">
              {item.title}
            </h3>
            
            <p className="text-gray-300 text-sm md:text-base font-light mb-5 opacity-90">
              Get Latest Collection Details
            </p>

            <div className="opacity-95 group-hover:opacity-100 transition-opacity duration-500 w-full">
              <RotatingWhatsAppButton className="w-full" asLink={false} />
            </div>
          </div>
        </div>
      </a>
      </motion.div>
      
      {/* Display text below the card */}
      <div className="mt-4 text-center">
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#25D366] hover:text-[#128C7E] transition-colors text-sm md:text-base font-medium flex items-center justify-center gap-2"
        >
          <span>✨</span> Get Latest Collection Details on WhatsApp
        </a>
      </div>
    </motion.div>
  );
};
