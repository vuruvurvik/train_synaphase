import React from "react";
import { Box, Typography } from "@mui/material";

export default function TrainLoader() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100%"
      sx={{
        textAlign: "center",
        bgcolor: "#ffffff", // ✅ plain white background
      }}
    >
      {/* Train GIF or SVG */}
      <Box
        component="img"
        src="/train-loader.gif" // put train-loader.gif inside /public/
        alt="Loading..."
        sx={{ width: 300, height: 180, mb: 2 }}
      />
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          background: "linear-gradient(90deg, #2563eb, #06b6d4)", // keeps RailSynapse brand look
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Loading next section...
      </Typography>
    </Box>
  );
}
