"use client"

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

// Destinations section with brutalist styling
const DestinationsSection = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  // Start animations when section comes into view
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }
    }
  };
  
  // Destination card hover effect
  const cardVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 0.98,
      boxShadow: "8px 8px 0px rgba(26, 30, 39, 1)",
      translateX: -4,
      translateY: -4,
      transition: { duration: 0.3 }
    }
  };
  
  // Destinations data
  const destinations = [
    {
      id: 1,
      name: 'Patagonia',
      description: 'Glaciares, montañas y paisajes impresionantes',
      color: '#4ECDC4',
      image: '/images/patagonia.jpg'
    },
    {
      id: 2,
      name: 'Buenos Aires',
      description: 'La ciudad del tango y la cultura vibrante',
      color: '#FFC935',
      image: '/images/bsas.jpg'
    },
    {
      id: 3,
      name: 'Mendoza',
      description: 'Tierra del vino y los Andes majestuosos',
      color: '#4ECDC4',
      image: '/images/mendoza.jpg'
    },
    {
      id: 4,
      name: 'Iguazú',
      description: 'Cascadas monumentales y selva tropical',
      color: '#FFC935',
      image: '/images/iguazu.jpg'
    }
  ];
  
  return (
    <section id="destinos" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Brutalist decorative element */}
      <div className="absolute top-0 right-0 w-32 h-32 border-2 border-[#1A1E27] -rotate-12 z-0"></div>
      <div className="absolute bottom-24 left-12 w-24 h-24 bg-[#FFC935] -rotate-6 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div 
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Violet_Sans'] font-light mb-4">
            Destinos <span className="text-[#FFC935]">Impresionantes</span>
          </h2>
          <p className="text-xl font-['Violet_Sans'] font-light max-w-2xl mx-auto">
            Descubre los lugares más emblemáticos de Argentina con nuestros tours exclusivos a precios accesibles.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              className="brutalist-container p-6 bg-white relative aspect-[3/4] flex flex-col"
              variants={itemVariants}
              whileHover={cardVariants.hover}
              initial="initial"
              custom={index}
            >
              {/* Destination card content */}
              <div className="flex flex-col h-full">
                {/* Destination image */}
                <div className="mb-6 h-40 overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.name} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Destination number */}
                <span className="absolute top-4 right-4 font-['Violet_Sans'] font-light text-5xl opacity-20">
                  {destination.id}
                </span>
                
                {/* Color accent */}
                <div 
                  className="w-16 h-1 mb-6" 
                  style={{ backgroundColor: destination.color }}
                ></div>
                
                {/* Destination name */}
                <h3 className="text-3xl font-['Violet_Sans'] font-light mb-3">
                  {destination.name}
                </h3>
                
                {/* Destination description */}
                <p className="font-['Violet_Sans'] font-light text-[#1A1E27]/70 mb-6">
                  {destination.description}
                </p>
                
                {/* Learn more link with animation */}
                <motion.a 
                  href="#precios" 
                  className="mt-auto font-['Violet_Sans'] text-[#1A1E27] flex items-center gap-2 hover:text-[#FFC935] transition-colors"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Ver precios
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor"/>
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DestinationsSection;
