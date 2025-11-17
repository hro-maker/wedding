// src/hooks/useParallax.ts
import { useState, useEffect } from "react";
import { useScroll, useTransform } from "framer-motion";

/**
 * Custom hook to calculate a parallax motion value based on scroll position.
 * @param speed - A multiplier for the scroll effect (e.g., 0.5 for a slower effect).
 * @returns A motion value representing the vertical translation for parallax.
 */
export const useParallax = (speed: number) => {
  const { scrollY } = useScroll();
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Calculate the y-transform based on scrollY.
  // We offset by half the window height to start the effect around the middle of the screen.
  const y = useTransform(scrollY, (value) => {
    const scroll = value - windowHeight / 2;
    return scroll * speed;
  });

  return y;
};