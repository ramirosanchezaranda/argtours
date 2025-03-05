"use client"

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

// Experience section showcasing what makes the tours special
const ExperienceSection = () => {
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
        staggerChildren: 0.15,
        delayChildren: 0.3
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
  
  // Experience features
  const experiences = [
    {
      icon: '🌿',
      title: 'Experiencias Auténticas',
      description: 'Descubre Argentina como un local, con experiencias genuinas lejos del turismo masivo.'
    },
    {
      icon: '💰',
      title: 'Precios Transparentes',
      description: 'Sin costos ocultos. Todos nuestros tours tienen precios claros y accesibles.'
    },
    {
      icon: '👥',
      title: 'Grupos Reducidos',
      description: 'Máximo 8 personas por grupo para asegurar una experiencia personalizada.'
    },
    {
      icon: '🗣️',
      title: 'Guías Locales',
      description: 'Expertos que conocen cada rincón y te compartirán historias que no encontrarás en las guías.'
    }
  ];
  
  return (
    <section id="experiencias" className="py-24 relative" ref={ref}>
      {/* Brutalist background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-[20%] w-full h-1 bg-[#FFC935]"></div>
        <div className="absolute bottom-0 right-[20%] w-full h-1 bg-[#4ECDC4]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="vanguard-grid">
          {/* Section heading with brutalist styling */}
          <motion.div 
            className="col-span-12 md:col-span-5 mb-16 md:mb-0"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="sticky top-32">
              <div className="brutalist-container p-8 inverted-radius bg-white">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Violet_Sans'] font-light mb-4">
                  La <span className="text-[#FFC935]">Experiencia</span> Argentina
                </h2>
                <p className="text-xl font-['Violet_Sans'] font-light">
                  Nuestros tours están diseñados para ofrecerte lo mejor de Argentina a precios accesibles, sin comprometer la calidad.
                </p>
                
                {/* Brutalist decorative element */}
                <div className="absolute -bottom-4 -right-4 w-16 h-16 border-2 border-[#1A1E27] rotate-12 z-0 hidden md:block bg-white"></div>
              </div>
            </div>
          </motion.div>
          
          {/* Features grid with brutalist styling */}
          <motion.div 
            className="col-span-12 md:col-span-6 md:col-start-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            {experiences.map((item) => (
              <motion.div 
                key={item.title} 
                className="brutalist-container p-6 bg-white"
                variants={itemVariants}
                whileHover={{
                  translateY: -5,
                  boxShadow: '6px 6px 0px rgba(26, 30, 39, 1)',
                  transition: { duration: 0.3 }
                }}
              >
                {/* Icon */}
                <div className="text-4xl mb-4">{item.icon}</div>
                
                {/* Title */}
                <h3 className="text-2xl font-['Violet_Sans'] font-light mb-2">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="font-['Violet_Sans'] font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Testimonial with brutalist styling */}
        <motion.div 
          className="mt-24 grid-item-offset-right"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="brutalist-container p-8 bg-[#F5F5F5] max-w-2xl">
            <div className="text-4xl text-[#FFC935] mb-4">❝</div>
            <p className="text-xl md:text-2xl font-['Violet_Sans'] font-light italic mb-6">
              Nunca pensé que podría conocer tantos lugares increíbles de Argentina sin gastar una fortuna. El tour superó todas mis expectativas.
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full bg-[#1A1E27] flex items-center justify-center text-white">
                <span className="font-['Violet_Sans']">MG</span>
              </div>
              <div className="ml-4">
                <p className="font-['Violet_Sans'] font-medium">María González</p>
                <p className="text-sm text-[#1A1E27]/70 font-['Violet_Sans']">Buenos Aires, Argentina</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
