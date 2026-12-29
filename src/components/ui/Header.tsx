"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const navItems = ['Destinos', 'Experiencias', 'Precios'];

// Header component with navigation links
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Track scrolling to adjust header styling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Animation variants
  const navItemVariants = {
    initial: { opacity: 0, y: -10 },
    animate: (custom: number) => ({ 
      opacity: 1, 
      y: 0,
      transition: { 
        delay: custom * 0.1,
        duration: 0.5
      }
    }),
    hover: { 
      scale: 1.05,
      transition: { duration: 0.2 } 
    }
  };
  
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled || isMenuOpen ? 'py-3 bg-white shadow-md' : 'py-6'
    }`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <motion.div 
          className="text-2xl font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FFC935] font-['Violet_Sans'] font-normal">ARGENTINA</span>TOURS
        </motion.div>
        
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-[#1A1E27] hover:text-[#FFC935] transition-colors font-['Violet_Sans'] font-normal tracking-tight"
              custom={index}
              initial="initial"
              animate="animate"
              whileHover="hover"
              variants={navItemVariants}
            >
              {item}
            </motion.a>
          ))}
        </nav>
        
        {/* CTA Button */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Button href="#precios" variant="secondary">
            Ver precios
          </Button>
        </motion.div>
        
        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden p-2 text-[#1A1E27]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </motion.button>
      </div>
      {isMenuOpen && (
        <nav className="md:hidden container mx-auto px-4 pt-3 flex flex-col">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-[#1A1E27] font-['Violet_Sans']"
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
