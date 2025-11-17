"use client";

import { useState, useEffect } from "react";
import { Box, Typography, Button, Grid, ThemeProvider, createTheme } from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import { scroller } from "react-scroll";

// --- Custom Theme ---
const elegantTheme = createTheme({
  typography: {
    fontFamily: [
      'Georgia',
      'Palatino Linotype',
      'Times New Roman',
      'serif',
    ].join(','),
    h1: { fontWeight: 900, fontSize: '6rem', lineHeight: 0.8 },
    h2: { fontWeight: 600 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 600 }
  },
  palette: {
    primary: { main: '#A0522D' },
    secondary: { main: '#8B4513' },
  },
});

// Countdown interface
interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const unitsLabels: Record<keyof Countdown, string> = {
  days: "ՕՐ",
  hours: "ԺԱՄ",
  minutes: "ՐՈՊԵ",
  seconds: "ՎՐԿՆ",
};

export const HeroCountdown = ({ targetDate }: { targetDate: Date | string }) => {
  const target = new Date(targetDate);
  const eventDay = target.getDate().toString().padStart(2, '0');
  const eventMonth = (target.getMonth() + 1).toString().padStart(2, '0');
  const eventYear = target.getFullYear().toString().slice(-2);
  const coupleName = "ՍԵՅՐԱՆ & ԱՆԻ";
  const invitationText = "Սիրով հրավիրում ենք Ձեզ մեր հարսանեկան հանդեսին";

  const [time, setTime] = useState<Countdown>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Countdown Logic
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
    scroller.scrollTo(id, { smooth: true, duration: 800, offset: -50 });
  };

  // --- Fade on Scroll ---
  const { scrollYProgress } = useScroll();
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]); // fades background
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]); // content soft fade

  return (
    <ThemeProvider theme={elegantTheme}>
      {/* Background Image Layer (motion) */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: 1,
          opacity: bgOpacity,
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)),
            url("https://i.pinimg.com/736x/8b/87/77/8b87773763690e844ef0e290770fefd1.jpg")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Foreground Content */}
      <motion.div style={{ opacity: contentOpacity }}>
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            zIndex: 2,
            color: elegantTheme.palette.secondary.main,
            py: 8,
            px: 2,
          }}
        >
          {/* Title */}
          <Typography
            variant="h5"
            sx={{
              mb: 1,
              letterSpacing: 3,
              fontWeight: 700,
              color: elegantTheme.palette.secondary.main,
              textAlign: "center"
            }}
          >
            ՀԱՐՍԱՆԵԿԱՆ ՀՐԱՎԵՐ
          </Typography>

          {/* Date */}
          <Grid container justifyContent="center" alignItems="center" spacing={2} sx={{ my: 4 }}>
            <Grid item sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Typography variant="h1" sx={{ fontSize: { xs: '6rem', sm: '10rem' }, color: elegantTheme.palette.primary.main }}>{eventDay}</Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: '6rem', sm: '10rem' }, color: elegantTheme.palette.primary.main, my: 1 }}>{eventMonth}</Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: '6rem', sm: '10rem' }, color: elegantTheme.palette.primary.main }}>{eventYear}</Typography>
            </Grid>
          </Grid>

          {/* Names */}
          <Typography variant="h2" sx={{ fontWeight: 600, fontSize: { xs: '2.5rem', sm: '4rem' }, textAlign: "center" }}>
            {coupleName}
          </Typography>

          {/* Invitation Text */}
          <Typography variant="h5" sx={{ mt: 4, mb: 2, fontSize: { xs: "1rem", md: "1.2rem" }, color: '#eee', textAlign: "center" }}>
            {invitationText}
          </Typography>

          {/* Countdown */}
          <Box sx={{ mt: 4, mb: 6 }}>
            <Typography variant="h6" sx={{ mb: 2, textTransform: 'uppercase', color: elegantTheme.palette.primary.main, letterSpacing: 2, textAlign: "center" }}>
              ՄԻՆՉ ՀԱՐՍԱՆԻՔԸ ՄՆԱՑ
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center", gap: { xs: 2, md: 4 }, flexWrap: "wrap" }}>
              {units.map((unit) => (
                <Box
                  key={unit}
                  sx={{
                    p: { xs: 1.5, md: 3 },
                    background: "#ffffff",
                    borderRadius: '50%',
                    width: { xs: 70, md: 100 },
                    height: { xs: 70, md: 100 },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: "5px 5px 10px #d0c7c0, -5px -5px 10px #ffffff",
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: { xs: "1.2rem", md: "2rem" }, color: elegantTheme.palette.secondary.main }}>
                    {formatNumber(time[unit])}
                  </Typography>
                  <Typography sx={{ textTransform: "uppercase", fontSize: { xs: 10, md: 11 }, mt: 0.5, fontWeight: 600, color: "#666" }}>
                    {unitsLabels[unit]}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Scroll Button */}
          <Button
            variant="contained"
            onClick={() => scrollToSection("program-section")}
            sx={{
              fontWeight: 700,
              py: 1.5,
              px: 4,
              bgcolor: elegantTheme.palette.secondary.main,
              '&:hover': { bgcolor: '#6b3711' },
              borderRadius: 8,
              textTransform: 'uppercase',
              letterSpacing: 1,
              boxShadow: '0 5px 15px rgba(139, 69, 19, 0.3)'
            }}
          >
            Տեսնել Ծրագիրը
          </Button>
        </Box>
      </motion.div>
    </ThemeProvider>
  );
};
