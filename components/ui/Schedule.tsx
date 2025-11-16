"use client";

import { Box, Typography, Card, CardContent, Button } from "@mui/material";
import { motion } from "framer-motion";

interface EventItem {
  title: string;
  time: string;
  address: string;
  mapUrl: string;
}

export const Schedule = ({ events }: { events: EventItem[] }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Box sx={{ py: { xs: 6, md: 12 }, px: 2 }}>
      <Typography
        variant="h4"
        sx={{
          mb: { xs: 4, md: 6 },
          textAlign: "center",
          fontWeight: 700,
          fontSize: { xs: "1.5rem", md: "2rem" }
        }}
      >
        Օրվա ծրագիրը
      </Typography>
      <Box
        sx={{
          display: "grid",
          gap: { xs: 3, md: 4 },
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }
        }}
      >
        {events.map((ev, i) => (
          <motion.div
            key={ev.title}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Card
              component={motion.div}
              whileHover={{ scale: 1.03, boxShadow: "0px 10px 25px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
              sx={{
                borderRadius: 3,
                p: { xs: 2, md: 3 },
                cursor: "pointer",
                background: "linear-gradient(145deg, #fff 0%, #f7f0ea 100%)",
                boxShadow: "0px 10px 25px rgba(0,0,0,0.12), 0px 4px 10px rgba(0,0,0,0.06)"
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  {ev.title}
                </Typography>
                <Typography sx={{ mb: 0.5 }}>⏰ {ev.time}</Typography>
                <Typography sx={{ mb: 2 }}>📍 {ev.address}</Typography>
                <Button
                  variant="outlined"
                  sx={{ textTransform: "none" }}
                  onClick={() => window.open(ev.mapUrl, "_blank")}
                >
                  Ինչպես հասնել
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
};
