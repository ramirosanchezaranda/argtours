import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import "@fontsource/inter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Argentina Tours | Experiencias auténticas a menor precio",
  description: "Tours personalizados por Argentina con experiencias auténticas a precios accesibles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="overflow-x-hidden">
        {children}
        
        {/* Animation observer script */}
        <Script id="animation-observer">
          {`
            // Simple Intersection Observer setup for animations
            document.addEventListener('DOMContentLoaded', () => {
              const fadeElems = document.querySelectorAll('.fade-in');
              
              // Create an observer for fade-in elements
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                  }
                });
              }, { threshold: 0.15 });
              
              // Observe all fade-in elements
              fadeElems.forEach(elem => {
                observer.observe(elem);
              });
            });
          `}
        </Script>
      </body>
    </html>
  );
}
