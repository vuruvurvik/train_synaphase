// pages/DashboardPage.js
import React from "react";
import { Grid, Box, Paper, Typography } from "@mui/material";
import KPIs from "../components/KPIs";
import PerformanceCharts from "../components/PerformanceCharts";
import TrainTimeline from "../components/TrainTimeline";
import ResourceStatus from "../components/ResourceStatus";
import AIInsights from "../components/AIInsights";
import Recommendations from "../components/Recommendations";

/**
 * This page composes the main dashboard pieces
 */
export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 800 }}>Overview</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <KPIs />
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, borderRadius: 2, height: 520 }}>
            <PerformanceCharts />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, borderRadius: 2, height: 520, display: "flex", flexDirection: "column" }}>
            <AIInsights />
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>Section Timeline — Gantt View</Typography>
            <TrainTimeline />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>Resources</Typography>
            <ResourceStatus />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>Recommendations</Typography>
            <Recommendations />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
