// src/components/ImageGalleryCarousel.tsx

"use client";

import { Box, Paper, useTheme, useMediaQuery } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

// Placeholder data for your gallery images
const galleryImages = [
  { id: 1, url: 'https://images.squarespace-cdn.com/content/v1/63052619b0f81122751533e9/1668105102658-8Q83YSG0F0UB8WPEPGLC/couples-photography-afp-2.jpg?format=2500w', alt: "Couple walking through field" },
  { id: 2, url: 'https://images.squarespace-cdn.com/content/v1/63052619b0f81122751533e9/1668105123966-OR5DVVRV4LY6IV9IYNL7/couples-photography-afp-27.jpg?format=1000w', alt: "Couple sitting in field" },
  { id: 3, url: 'https://images.squarespace-cdn.com/content/v1/63052619b0f81122751533e9/1668105198260-SEIQIVVGF6VX40U36243/couples-photography-afp-21.jpg?format=1000w', alt: "Couple in jeep" },
  { id: 4, url: 'https://i.pinimg.com/236x/2c/e5/0c/2ce50c4ff9a7a87acf1a3a30948763b1.jpg', alt: "Sunset portrait" },
  { id: 5, url: 'https://assets.hongkiat.com/uploads/wedding-invitation-designs/1-online-wedding-invitations.jpg', alt: "Close-up moment" },
];

// Configuration for auto-scrolling
const SCROLL_INTERVAL = 4000; // 4 seconds per slide

export const ImageGalleryCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // Display 3 images per view consistently
  const imagesPerView = 3;

  // Function to move to the next slide
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % galleryImages.length
    );
  }, []);

  // Set up the automatic scroll timer
  useEffect(() => {
    const timer = setInterval(nextSlide, SCROLL_INTERVAL);
    
    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Define responsive dimensions
  const mobileWidth = '30%'; 
  const mobileHeight = '200px'; 
  const desktopWidth = '30%';
  const desktopHeight = '450px';

  return (
    <Box 
      sx={{ 
        width: '100%', 
        maxWidth: '1200px', 
        mx: 'auto', 
        my: 6, 
        overflow: 'hidden',
        position: 'relative', 
        p: 2, 
        background: '#f9f4ec', 
      }}
    >
      <Box 
        sx={{ 
          display: 'flex', 
          width: '100%', 
          justifyContent: 'center', 
          gap: { xs: 1, sm: 3 }
        }}
      >
        {Array.from({ length: imagesPerView }).map((_, index) => {
            const imageIndex = (currentIndex + index) % galleryImages.length;
            const image = galleryImages[imageIndex];

            // Define scale and opacity based on position (center image is larger/opaque)
            const scaleFactor = index === 1 ? 1.05 : 0.9;
            const opacityFactor = index === 1 ? 1 : 0.7;

            return (
                <motion.div
                    // Key changes on every scroll to trigger the slide animation for the whole set
                    key={image.id + '-' + currentIndex} 
                    initial={{ scale: 0.8, opacity: 0.2 }}
                    animate={{ 
                        scale: scaleFactor, 
                        opacity: opacityFactor,
                        transition: { 
                            duration: 3, // Smooth transition over 1 second
                            ease: "easeInOut" // Gentle start and end
                        }
                    }}
                    style={{ 
                        flexShrink: 0, 
                        width: isMobile ? mobileWidth : desktopWidth, 
                        height: isMobile ? mobileHeight : desktopHeight,
                        cursor: 'pointer',
                        marginTop: index % 2 === 0 && !isMobile ? '40px' : '0', 
                    }}
                >
                    <Paper 
                        elevation={8} 
                        sx={{ 
                            width: '100%', 
                            height: '100%',
                            backgroundImage: `url(${image.url})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '5px',
                            transition: 'all 0.3s ease-in-out',
                            '&:hover': {
                                transform: 'scale(1.02)',
                                boxShadow: '0 15px 35px rgba(0,0,0,0.25)',
                            },
                        }}
                        aria-label={image.alt}
                    />
                </motion.div>
            );
        })}
      </Box>
    </Box>
  );
};