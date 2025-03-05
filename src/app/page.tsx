"use client"

import React from 'react';
import Head from 'next/head';
import { motion, useScroll } from 'framer-motion';

// Import components
import Header from '@/components/ui/Header';
import HeroSection from '@/components/sections/HeroSection';
import DestinationsSection from '@/components/sections/DestinationsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import PricingSection from '@/components/sections/PricingSection';
import Footer from '@/components/ui/Footer';

export default function Home() {
  // Setup scroll progress animation
  const { scrollYProgress } = useScroll();

  return (
    <>
      <Head>
        <title>ArgentinaTours - Descubre Argentina a Precios Accesibles</title>
        <meta name="description" content="Tours personalizados por toda Argentina con experiencias auténticas a precios accesibles." />
      </Head>

      {/* Progress bar using framer-motion */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#FFC935] z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Header component */}
      <Header />

      <main className="min-h-screen">
        {/* Hero section */}
        <HeroSection />

        {/* Destinations section */}
        <DestinationsSection />

        {/* Experience section */}
        <ExperienceSection />

        {/* Pricing section */}
        <PricingSection />

        {/* Footer component */}
        <Footer />
      </main>
    </>
  );
}
