import React from "react";
import { Box, Typography, Fade, Grow } from "@mui/material";

export default function SplashScreen() {
  return (
    <Fade in timeout={800}>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        height="100vh"
        sx={{
          textAlign: "center",
          bgcolor: "#ffffff", // ✅ plain white background
        }}
      >
        {/* ✅ Quote first */}
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            mb: 2,
            fontStyle: "italic",
            fontWeight: 500,
            background: "linear-gradient(90deg, #2563eb, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            maxWidth: "80%",
          }}
        >
          “Safety and punctuality are not just goals, they are promises to every passenger.”
        </Typography>

        {/* ✅ Bigger logo with less spacing */}
        <Grow in timeout={1200}>
          <Box
            component="img"
            src="/railsynapse-logo.svg"
            alt="RailSynapse Logo"
            sx={{
              width: 850,
              height: 850,
              mb: 2,
            }}
          />
        </Grow>

        {/* ✅ Tagline closer to logo */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            background: "linear-gradient(90deg, #2563eb, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          AI-Powered Railway Traffic Optimization
        </Typography>
      </Box>
    </Fade>
  );
}
