"use client";

import { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { animateScroll as scroll, scroller } from "react-scroll";

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const unitsLabels: Record<keyof Countdown, string> = {
  days: "ՕՐ",
  hours: "ԺԱՄ",
  minutes: "ՐԴ",
  seconds: "ՎՅՈՒՏ"
};

export const HeroCountdown = ({ targetDate }: { targetDate: Date | string }) => {
  const target = new Date(targetDate);

  const [time, setTime] = useState<Countdown>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const tick = () => {
      const total = target.getTime() - Date.now();
      setTime({
        days: Math.max(Math.floor(total / (1000 * 60 * 60 * 24)), 0),
        hours: Math.max(Math.floor((total / (1000 * 60 * 60)) % 24), 0),
        minutes: Math.max(Math.floor((total / (1000 * 60)) % 60), 0),
        seconds: Math.max(Math.floor((total / 1000) % 60), 0)
      });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = ["days", "hours", "minutes", "seconds"] as const;

  const formatNumber = (n: number) => n.toString().padStart(2, "0");

  const scrollToSection = (id: string) => {
    scroller.scrollTo(id, {
      smooth: true,
      duration: 800,
      offset: -50 // adjust for fixed header if any
    });
  };

  return (
    <Box
      sx={{
        py: { xs: 6, md: 12 },
        px: { xs: 2, md: 0 },
        background: "linear-gradient(180deg, #fef6f0 0%, #f9ede4 100%)",
        textAlign: "center"
      }}
    >
      {/* Hero Title */}
      <Typography
        variant="h2"
        sx={{ mb: 2, fontWeight: 700, fontSize: { xs: "2rem", md: "3rem" } }}
      >
        Սեյրան & Անին
      </Typography>
      <Typography
        variant="h5"
        sx={{ mb: 4, fontWeight: 500, fontSize: { xs: "1rem", md: "1.5rem" } }}
      >
        Սիրով հրավիրում ենք Ձեզ մեր հիշարժան օրվան
      </Typography>

      {/* Countdown Boxes */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: { xs: 2, md: 4 },
          flexWrap: "wrap",
          mb: 6
        }}
      >
        {units.map((unit) => (
          <Box
            key={unit}
            sx={{
              p: { xs: 2, md: 3 },
              background: "linear-gradient(145deg, #fff 0%, #f7f0ea 100%)",
              borderRadius: 3,
              minWidth: { xs: 60, md: 80 },
              boxShadow:
                "0px 10px 25px rgba(0,0,0,0.12), 0px 4px 10px rgba(0,0,0,0.06)",
              cursor: "default"
            }}
          >
            <Typography
              sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.5rem" } }}
            >
              {formatNumber(time[unit])}
            </Typography>
            <Typography
              sx={{ textTransform: "uppercase", fontSize: { xs: 10, md: 12 }, mt: 0.5, fontWeight: 600 }}
            >
              {unitsLabels[unit]}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Scroll Button */}
      <Button
        variant="contained"
        onClick={() => scrollToSection("rsvp-section")}
        sx={{ fontWeight: 700, py: 1.5 }}
      >
        Հաստատել ներկայությունը
      </Button>
    </Box>
  );
};
