// theme.js
import React, { useMemo } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

export default function ThemeProviderWrapper({ children }) {
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: "light",
          primary: { main: "#2563eb" }, // vivid professional blue
          secondary: { main: "#06b6d4" }, // cyan accent
          background: {
            default: "#f5f7fa", // soft, airy background
            paper: "#ffffff",   // clean white for cards
          },
          success: { main: "#16a34a" }, // green
          warning: { main: "#f59e0b" }, // amber
          error: { main: "#dc2626" },   // red
          text: { primary: "#1e293b", secondary: "#475569" }, // dark slate for readability
          divider: "rgba(0,0,0,0.08)",
        },
        typography: {
          fontFamily: ["Inter", "Roboto", "Helvetica", "Arial", "sans-serif"].join(","),
          h4: { fontWeight: 800 },
          h5: { fontWeight: 700 },
          h6: { fontWeight: 600 },
          subtitle1: { fontWeight: 600 },
          button: { fontWeight: 600 },
        },
        shape: { borderRadius: 14 },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: {
                borderRadius: 14,
                backgroundImage: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)", // soft shadows
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 10,
              },
              containedPrimary: {
                backgroundImage: "linear-gradient(90deg, #2563eb, #06b6d4)", // blue → cyan
                color: "#fff",
              },
              containedSecondary: {
                backgroundImage: "linear-gradient(90deg, #7c3aed, #06b6d4)", // violet → cyan
                color: "#fff",
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                background: "rgba(255,255,255,0.95)", // light translucent bar
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(0,0,0,0.06)",
              },
            },
          },
        },
      }),
    []
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
