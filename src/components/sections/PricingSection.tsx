"use client"

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Button from '../ui/Button';

// Pricing section with brutalist elements
const PricingSection = () => {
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
  
  // Pricing plans data
  const plans = [
    {
      title: 'Económico',
      price: '25.000',
      color: '#4ECDC4',
      features: [
        'Transporte compartido',
        'Guía turístico (grupos)',
        'Itinerario básico',
        'Acceso a atracciones principales'
      ]
    },
    {
      title: 'Estándar',
      price: '45.000',
      color: '#FFC935',
      popular: true,
      features: [
        'Transporte privado',
        'Guía turístico bilingüe',
        'Itinerario personalizable',
        'Todas las entradas incluidas',
        'Comidas tradicionales'
      ]
    },
    {
      title: 'Premium',
      price: '75.000',
      color: '#4ECDC4',
      features: [
        'Transporte de lujo',
        'Guía turístico exclusivo',
        'Itinerario a medida',
        'Experiencias VIP',
        'Gastronomía gourmet',
        'Alojamiento premium'
      ]
    }
  ];
  
  return (
    <section id="precios" className="py-24 relative diagonal-section bg-[#F5F5F5]" ref={ref}>
      <div className="container mx-auto px-4 md:px-8 relative">
        {/* Vanguard container for heading with inverted border radius */}
        <motion.div 
          className="mb-16 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="brutalist-container p-8 md:p-12 inverted-radius bg-white max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Violet_Sans'] font-light mb-4">
              Tours a <span className="text-[#FFC935]">Menor Precio</span>
            </h2>
            <p className="text-xl font-['Violet_Sans'] font-light max-w-xl mx-auto">
              Ofrecemos la mejor relación calidad-precio del mercado sin comprometer la experiencia.
            </p>
          </div>
          
          {/* Brutalist decorative elements */}
          <div className="absolute -top-8 -left-8 w-16 h-16 border-2 border-[#1A1E27] rotate-12 z-0 hidden md:block"></div>
          <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-[#FFC935] -rotate-6 z-0 hidden md:block"></div>
        </motion.div>
        
        {/* Pricing cards grid with brutalist elements */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {plans.map((plan) => (
            <motion.div 
              key={plan.title}
              className={`brutalist-container bg-white p-8 relative ${plan.popular ? 'md:-mt-8 md:mb-8' : ''}`}
              variants={itemVariants}
              whileHover={{
                translateY: -5,
                boxShadow: '6px 6px 0px rgba(26, 30, 39, 1)',
                transition: { duration: 0.3 }
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 -right-3 bg-[#FFC935] text-white py-1 px-4 text-sm font-['Violet_Sans'] brutalist-container">
                  Popular
                </div>
              )}
              
              {/* Plan color accent */}
              <div 
                className="w-16 h-1 mb-4" 
                style={{ backgroundColor: plan.color }}
              ></div>
              
              {/* Plan title and pricing */}
              <h3 className="text-2xl font-['Violet_Sans'] font-light mb-2">
                {plan.title}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-['Violet_Sans'] font-light">${plan.price}</span>
                <span className="text-[#1A1E27]/60 font-['Violet_Sans'] ml-1">ARS</span>
              </div>
              
              {/* Features list */}
              <ul className="mb-8 font-['Violet_Sans'] space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <span className="mr-2 text-[#FFC935]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* CTA button */}
              <Button 
                variant={plan.popular ? 'primary' : 'secondary'} 
                className="w-full brutalist-container"
              >
                Seleccionar Plan
              </Button>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Additional info with vanguard layout */}
        <motion.div 
          className="mt-20 grid-item-offset-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.8 } }}
        >
          <div className="brutalist-container p-6 bg-white max-w-lg inverted-radius">
            <h4 className="font-['Violet_Sans'] text-2xl font-light mb-4">
              ¿Buscas algo único?
            </h4>
            <p className="font-['Violet_Sans'] font-light mb-4">
              también ofrecemos tours personalizados adaptados a tus necesidades específicas y presupuesto.
            </p>
            <motion.a 
              href="#" 
              className="font-['Violet_Sans'] text-[#1A1E27] flex items-center gap-2 hover:text-[#FFC935] transition-colors"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              Contáctanos para un presupuesto
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor"/>
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
