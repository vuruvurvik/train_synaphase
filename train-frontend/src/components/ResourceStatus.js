// components/ResourceStatus.js
import React from "react";
import { Grid, Card, CardContent, Typography, Chip, Box } from "@mui/material";

/**
 * Small resource grid cards with status and AI recommendation.
 */

const resources = [
  { id: "R1", status: "occupied", train: "E101", eta: 4, recommendation: "Maintain speed", priority: "High" },
  { id: "R2", status: "clear", train: null, eta: null, recommendation: "Available", priority: "Low" },
  { id: "Platform 3", status: "approaching", train: "L205", eta: 2, recommendation: "Prepare platform", priority: "Medium" }
];

export default function ResourceStatus() {
  return (
    <Grid container spacing={2}>
      {resources.map((r) => (
        <Grid item xs={12} sm={6} md={4} key={r.id}>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{r.id}</Typography>
                <Chip label={r.status.toUpperCase()} size="small" color={r.status === "occupied" ? "error" : r.status === "clear" ? "success" : "warning"} />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {r.train ? `Train: ${r.train}` : "No assigned train"}
              </Typography>

              <Typography variant="caption" sx={{ display: "block", mt: 1 }}>
                Recommendation: {r.recommendation}
              </Typography>

              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">Priority</Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{r.priority}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
