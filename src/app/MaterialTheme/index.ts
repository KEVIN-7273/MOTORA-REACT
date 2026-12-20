import { createTheme } from "@mui/material/styles";

/** MOTORA - och (light) mavzu: oq + och havorang */
const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f4f9fd",
      paper: "#ffffff",
    },
    primary: {
      main: "#1f6fb2",
      dark: "#16588f",
      light: "#e4f0fa",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#5bb3e6",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#1e2a38",
      secondary: "#5b6b7d",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          "@media (min-width: 1200px)": {
            maxWidth: "1240px",
          },
        },
      },
    },
  },
});

export default theme;
