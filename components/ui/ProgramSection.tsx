// src/components/ProgramSection.tsx

import { Box, Typography, Grid, Paper } from "@mui/material";
import { Link } from "react-scroll";

const weddingProgram = [
  { time: "11:30", title: "ՀԱՐՍԻ ՊԱՏՐԱՍՏՈՒԹՅՈՒՆ", description: "Հյուրանոցային սենյակ, հասցե: Երևան, Նազարբեկյան 25/5", icon: "💍" },
  { time: "16:00", title: "ՀԱՐՍԱՆԵԿԱՆ ՔԱՅԼԵՐԳ", description: "Սուրբ Գևորգ եկեղեցի", icon: "⛪" },
  { time: "18:30", title: "ԸՆԴՈՒՆԵԼՈՒԹՅՈՒՆ", description: "Ռեստորան «Անի», ք. Երևան", icon: "🥂" },
];

export const ProgramSection = () => {
  return (
    <Box
      id="program-section"
      sx={{
        py: 8,
        px: { xs: 2, md: 8 },
        background: "#fefdfd",
        textAlign: "center",
      }}
    >
      <Typography variant="h3" sx={{ mb: 6, fontWeight: 700, color: '#a0522d' }}>
        ԾՐԱԳԻՐԸ
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {weddingProgram.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 4, 
                borderRadius: 4, 
                bgcolor: '#fff', 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                justifyContent: 'flex-start'
              }}
            >
              <Typography variant="h2" sx={{ fontSize: '3rem', mb: 2 }}>
                {item.icon}
              </Typography>
              <Typography variant="h4" sx={{ mb: 1, fontWeight: 600, color: '#a0522d' }}>
                {item.time}
              </Typography>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                {item.title}
              </Typography>
              <Typography sx={{ color: '#6e6e6e' }}>
                {item.description}
              </Typography>
              {item.title === "ՀԱՐՍԻ ՊԱՏՐԱՍՏՈՒԹՅՈՒՆ" && (
                 <Link
                    to="location-section"
                    smooth={true}
                    duration={800}
                    offset={-50}
                    style={{ textDecoration: 'underline', color: '#8b4513', cursor: 'pointer', marginTop: '10px' }}
                >
                    ԻՆՉՊԵՍ ՀԱՍՆԵԼ
                </Link>
              )}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};