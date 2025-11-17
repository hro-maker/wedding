// src/app/WeddingPage.tsx (or similar main component)

"use client";

import { HeroCountdown } from "@/components/ui/HeroCountdown";
import { ImageGalleryCarousel } from "@/components/ui/ImageGalleryCarousel";
import { PhotoParallaxSection } from "@/components/ui/PhotoParallaxSection";
import { ProgramSection } from "@/components/ui/ProgramSection";
import { RsvpForm } from "@/components/ui/RsvpForm";
import { Box } from "@mui/material";

import { Element } from "react-scroll"; // Used for defining scroll targets

export default function WeddingPage() {
  // Use your actual wedding date here!
  const WEDDING_DATE = new Date('2025-12-25T18:30:00'); 
  
  return (
    <Box>
      {/* 1. Hero Section with Date and Countdown */}
      <Element name="hero-section">
        <HeroCountdown targetDate={WEDDING_DATE} />
      </Element>

      {/* 2. Parallax Image 1: Love Story */}
      <Element name="love-story">
        <PhotoParallaxSection 
          imageSrc="https://i.pinimg.com/736x/5b/28/0b/5b280bade066dbc36b64c63128fac137.jpg" // Replace with your image paths
          title="ՄԵՐ ՍԻՐՈ ՊԱՏՄՈՒԹՅՈՒՆԸ"
        />
      </Element>
      <ImageGalleryCarousel/>
      {/* 3. Program Section */}
      <ProgramSection />

      {/* 4. Parallax Image 2: Photo Gallery (The horse/nature photo from the video) */}
      <Element name="gallery-preview">
        <PhotoParallaxSection 
          imageSrc="https://t3.ftcdn.net/jpg/02/18/06/54/360_F_218065499_qIqGChM5CRvpnHjRwPulMJtWZee6LzR2.jpg" // Replace with your image paths
        />
      </Element>
<RsvpForm/>
      {/* 5. Location/RSVP Section (You'll need to create this) */}
      <Element name="location-section">
        <Box sx={{ py: 8, textAlign: 'center' }}>
          {/* Add Map component and RSVP Form here */}
          <p>Location / RSVP Section placeholder</p>
        </Box>
      </Element>

    </Box>
  );
}

/* * IMPORTANT: You need to add the image files 
* (`couple-hero.jpg`, `love-story-1.jpg`, `wedding-day-2.jpg`) 
* to your public directory for this code to work. 
*/