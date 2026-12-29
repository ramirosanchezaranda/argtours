"use client"

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Button from '../ui/Button';

const HeroSection = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Animation when component comes into view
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
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }
    }
  };
  
  return (
    <section className="relative min-h-screen pt-24 overflow-hidden">
      {/* Background elements - brutalist style */}
      <div className="absolute top-[20%] right-[10%] w-24 h-24 border-2 border-[#1A1E27] rotate-12 z-0"></div>
      <div className="absolute bottom-[15%] left-[5%] w-36 h-36 border-2 border-[#1A1E27] -rotate-6 z-0"></div>
      <div className="absolute top-[30%] left-[15%] w-16 h-16 bg-[#1ca59c] rotate-45 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="vanguard-grid">
          <motion.div 
            ref={ref}
            className="col-span-12 md:col-span-8 lg:col-span-6 md:col-start-1 relative"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            {/* Main headline */}
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl leading-none mb-6 font-['Violet_Sans'] font-light"
              initial="initial"
              animate="animate"
              variants={itemVariants}
            >
              Explora <br />
              <span className="text-[#ffc935]">Argentina</span> <br />
              a menor precio
            </motion.h1>
            
            {/* Subheadline */}
            <motion.p 
              className="text-xl md:text-2xl mb-10 font-['Violet_Sans'] font-light max-w-xl"
              initial="initial"
              animate="animate"
              variants={itemVariants}
              custom={1}
            >
              Tours personalizados con experiencias auténticas a precios accesibles.
            </motion.p>
            
            {/* CTA section */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <Button href="#destinos" className="brutalist-container text-center">Descubrir Tours</Button>
              <Button href="#precios" variant="secondary" className="brutalist-container text-center">Ver Precios</Button>
            </motion.div>
          </motion.div>
          
          {/* Hero image with brutalist container */}
          <motion.div 
            className="col-span-12 md:col-span-6 md:col-start-7 mt-12 md:mt-0 grid-item-offset-right"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="brutalist-container inverted-radius overflow-hidden aspect-[4/5] relative">
              {/* We'll use a placeholder image - in production this would be an actual image */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/20 to-[#4ECDC4]/20 z-10"></div>
              <div className="w-full h-full bg-[#F5F5F5] flex items-center justify-center">
                <img 
                  src="/images/img-hero.jpg" 
                  alt="Paisaje Argentino" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Brutalist decorative element */}
        <motion.div 
          className="absolute bottom-0 left-0 w-full h-8 bg-[#1ca59c] -z-10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1, ease: [0.25, 0.1, 0.25, 1.0] }}
          style={{ transformOrigin: 'left' }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
