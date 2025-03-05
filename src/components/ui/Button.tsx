"use client"

import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

// Button component with subtle animation effect
const Button = ({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick 
}: ButtonProps) => {
  
  // Animation variants
  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.03,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.98,
      transition: { duration: 0.1 } 
    }
  };
  
  // Button base styles
  const baseClass = 'font-["Violet_Sans"] font-normal text-base inline-block border-2 border-[#1A1E27] relative z-10';
  
  const variantClasses = {
    primary: 'bg-[#FFC935] text-white px-8 py-3',
    secondary: 'bg-white text-[#1A1E27] px-6 py-2'
  };
  
  return (
    <motion.button
      className={`${baseClass} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      variants={buttonVariants}
    >
      {children}
    </motion.button>
  );
};

export default Button;
