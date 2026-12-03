import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#75E3A0",
      contrastText: "#102119",
    },
    secondary: {
      main: "#A9E8C0",
    },
    background: {
      default: "#101A17",
      paper: "#1B2A24",
    },
    text: {
      primary: "#F2F7F3",
      secondary: "#C5D5CA",
    },
    divider: "#496457",
  },
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: `
    radial-gradient(ellipse at top right, #1D3D2C 0%, transparent 45%),
    linear-gradient(rgba(117, 227, 160, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(117, 227, 160, 0.035) 1px, transparent 1px)
  `,
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          backgroundRepeat: "no-repeat, repeat, repeat",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 8,
          padding: "10px 20px",
        },
        contained: {
          boxShadow: "0 4px 18px rgba(117, 227, 160, 0.2)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          position: "relative",
          backgroundImage: "none",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #75E3A0, #A9E8C0, #4B9D73)",
            zIndex: 1,
          },
        },
      },
    },
  },
});
