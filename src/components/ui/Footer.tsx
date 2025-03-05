"use client"

import React from 'react';
import { motion } from 'framer-motion';

// Footer component with brutalist styling
const Footer = () => {
  // Animation variants
  const containerVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    initial: { y: 20, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };
  
  // Footer link sections
  const footerSections = [
    {
      title: 'Destinos',
      links: ['Patagonia', 'Buenos Aires', 'Mendoza', 'Iguazú', 'Salta', 'Córdoba']
    },
    {
      title: 'Experiencias',
      links: ['Tours gastronómicos', 'Aventuras', 'Cultura & Historia', 'Naturaleza', 'City tours']
    },
    {
      title: 'Compañía',
      links: ['Sobre nosotros', 'Equipo', 'Testimonios', 'Blog', 'Contacto']
    }
  ];
  
  return (
    <footer className="bg-[#1A1E27] text-white py-16 relative overflow-hidden">
      {/* Brutalist decorative elements */}
      <div className="absolute top-0 left-0 w-full h-4 bg-[#1ca59c]"></div>
      <div className="absolute bottom-[20%] right-[10%] w-20 h-20 border-2 border-white opacity-10 rotate-12"></div>
      
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          initial="initial"
          animate="animate"
          variants={containerVariants}
        >
          {/* Brand section */}
          <motion.div variants={itemVariants}>
            <div className="text-2xl font-['Violet_Sans'] font-light mb-4">
              <span className="text-[#c6B35] font-['Violet_Sans'] font-normal">ARGENTINA</span>TOURS
            </div>
            <p className="font-['Violet_Sans'] font-light text-white/80 mb-6 max-w-xs">
              Tours personalizados con experiencias auténticas a precios accesibles por toda Argentina.
            </p>
            <div className="flex space-x-4">
              {/* Social media icons */}
              {['facebook', 'twitter', 'instagram'].map(social => (
                <a 
                  key={social} 
                  href="#" 
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-[#FFC935] transition-colors"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-white/80"></div>
                </a>
              ))}
            </div>
          </motion.div>
          
          {/* Nav sections */}
          {footerSections.map(section => (
            <motion.div key={section.title} variants={itemVariants}>
              <h3 className="text-xl font-['Violet_Sans'] font-normal mb-4 text-[#4ECDC4]">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map(link => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="font-['Violet_Sans'] font-light text-white/80 hover:text-white hover:pl-2 transition-all"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Bottom section with brutalist container */}
        <motion.div 
          className="mt-16 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-['Violet_Sans'] font-light text-white/60 text-sm mb-4 md:mb-0">
              {new Date().getFullYear()} ArgentinaTours. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="font-['Violet_Sans'] font-light text-white/60 text-sm hover:text-white">
                Términos & Condiciones
              </a>
              <a href="#" className="font-['Violet_Sans'] font-light text-white/60 text-sm hover:text-white">
                Privacidad
              </a>
              <a href="#" className="font-['Violet_Sans'] font-light text-white/60 text-sm hover:text-white">
                Cookies
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
