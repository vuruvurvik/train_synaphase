// components/KPIs.js
import React from "react";
import { Grid, Card, CardContent, Typography, Box, LinearProgress, Avatar } from "@mui/material";
import { Speed, Schedule, Assessment, CheckCircle, Train, SmartToy } from "@mui/icons-material";

/**
 * KPI card layout. Designed for compact data density.
 */
const KPI = ({ icon, title, value, unit, delta, color }) => (
  <Card sx={{ borderRadius: 2, minHeight: 110 }}>
    <CardContent>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar sx={{ bgcolor: color, width: 48, height: 48 }}>{icon}</Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="caption" color="text.secondary">{title}</Typography>
          <Typography variant="h6" sx={{ fontWeight: 800, mt: 0.5 }}>
            {value} <Typography component="span" variant="body2" sx={{ color: "text.secondary", ml: 1 }}>{unit}</Typography>
          </Typography>
          <Box sx={{ display: "flex", gap: 1, alignItems: "center", mt: 1 }}>
            <LinearProgress variant="determinate" value={Math.min(100, Math.max(0, delta + 50))} sx={{ flex: 1, height: 6, borderRadius: 4 }} />
            <Typography variant="caption" color={delta >= 0 ? "success.main" : "error.main"}>{delta >= 0 ? `+${delta}%` : `${delta}%`}</Typography>
          </Box>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

export default function KPIs() {
  // Mock KPI values. Replace with real fetch hooks.
  const kpis = [
    { title: "Throughput", value: 156, unit: "trains/hr", delta: 8.2, color: "primary.main", icon: <Speed /> },
    { title: "Avg delay", value: 3.2, unit: "min", delta: -12.4, color: "warning.main", icon: <Schedule /> },
    { title: "Utilization", value: 82, unit: "%", delta: 5.1, color: "secondary.main", icon: <Assessment /> },
    { title: "Punctuality", value: 96.8, unit: "%", delta: 2.3, color: "success.main", icon: <CheckCircle /> },
    { title: "Active trains", value: 34, unit: "active", delta: 0.0, color: "info.main", icon: <Train /> },
    { title: "AI decisions", value: 127, unit: "optimized", delta: 15.6, color: "error.main", icon: <SmartToy /> }
  ];

  return (
    <Grid container spacing={2}>
      {kpis.map((k, idx) => (
        <Grid key={k.title} item xs={12} sm={6} md={2}>
          <KPI {...k} />
        </Grid>
      ))}
    </Grid>
  );
}
