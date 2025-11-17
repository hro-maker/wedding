import React, { useRef, useLayoutEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Mock implementation of the useParallax hook for demonstration
// In a real project, this would be in its own file (`./useParallax`)
const useParallax = (speed) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, window.innerHeight], [0, window.innerHeight * speed]);
  return y;
};

// -------------------------------------------------------------------------
// PhotoParallaxSection Component (Updated to use the imageSrc prop)
// -------------------------------------------------------------------------

interface PhotoParallaxSectionProps {
  imageSrc: string;
  title: string;
}

export const PhotoParallaxSection = ({ imageSrc, title }: PhotoParallaxSectionProps) => {
  // Apply a subtle upward shift on scroll (negative speed for upward movement)
  // We use 0.3 here for a noticeable effect.
  const y = useParallax(-0.3); 

  // Check if imageSrc is valid or provide a fallback
  const finalImageSrc = imageSrc || 'https://images.squarespace-cdn.com/content/v1/63052619b0f81122751533e9/1668105257345-NOJUM7WKE69X5YXP1VIE/couples-photography-afp-25.jpg?format=750w';

  return (
    <div
      className="h-[80vh] flex justify-center items-center overflow-hidden relative"
    >
      <motion.div
        style={{
          y, // Apply the parallax motion to the div
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          // Make it slightly taller than the container (80vh * 1.5 = 120%) 
          // to allow the background image to move without showing empty space
          height: '150%', 
          backgroundImage: `url(${finalImageSrc})`, // <<< CORRECTLY USING PROP HERE
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform',
        }}
      />
      
      {title && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="z-10 p-6 bg-black bg-opacity-30 rounded-lg backdrop-blur-sm"
        >
          <h1 
            className="text-4xl sm:text-6xl text-white font-serif font-bold text-center tracking-wider"
            style={{ textShadow: '0 4px 15px rgba(0,0,0,0.9)' }}
          >
            {title}
          </h1>
        </motion.div>
      )}
    </div>
  );
};