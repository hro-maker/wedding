import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#a44f4f" },
    background: { default: "#fdf5f0" },
    text: { primary: "#333333" },
  },
  typography: {
    fontFamily: "Inter, sans-serif",
    h2: { fontWeight: 700 },
    h5: { fontWeight: 500 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0px 4px 10px rgba(0,0,0,0.15)",
          transition: "box-shadow 0.3s ease",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: "none" },
      },
    },
  },
});

export default theme;