import React from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Chip,
} from "@mui/material";
import {
  Psychology,
  ShowChart,
  Traffic,
  Engineering,
} from "@mui/icons-material";

const insights = [
  {
    id: 1,
    title: "Reroute Recommendation",
    detail: "Train T1 rerouted via Junction B to reduce congestion.",
    type: "optimization",
    impact: "High",
  },
  {
    id: 2,
    title: "Delay Prediction",
    detail: "Train T2 expected 12 min delay due to freight crossing.",
    type: "prediction",
    impact: "Medium",
  },
  {
    id: 3,
    title: "Conflict Resolution",
    detail: "Platform conflict auto-resolved between T3 and T4.",
    type: "conflict",
    impact: "Medium",
  },
  {
    id: 4,
    title: "Maintenance Alert",
    detail: "Signal X2 requires predictive maintenance in 48 hrs.",
    type: "maintenance",
    impact: "Low",
  },
];

const typeIcon = {
  optimization: <Psychology />,
  prediction: <ShowChart />,
  conflict: <Traffic />,
  maintenance: <Engineering />,
};

const impactColor = {
  High: "error",
  Medium: "warning",
  Low: "success",
};

export default function InsightsPage() {
  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        AI Insights
      </Typography>
      <Typography variant="body1" gutterBottom>
        AI-generated predictions, reroutes, conflicts, and maintenance alerts.
      </Typography>

      <Paper sx={{ mt: 3, p: 2, borderRadius: 3 }}>
        <List>
          {insights.map((i) => (
            <ListItem key={i.id} sx={{ mb: 1 }}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "primary.light" }}>{typeIcon[i.type]}</Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={i.title}
                secondary={i.detail}
                primaryTypographyProps={{ fontWeight: 600 }}
              />
              <Chip label={i.impact} color={impactColor[i.impact]} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
