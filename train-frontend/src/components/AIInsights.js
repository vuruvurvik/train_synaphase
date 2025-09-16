// components/AIInsights.js
import React from "react";
import { List, ListItem, ListItemAvatar, Avatar, ListItemText, Typography, Chip, Box } from "@mui/material";
import { Psychology, WarningAmber, Build } from "@mui/icons-material";

const insights = [
  { id: 1, title: "Reroute suggested for E101", msg: "Saves 4.2 min; avoids conflict at R2", ts: "2m", severity: "success", impact: "High" },
  { id: 2, title: "Delay forecast F301", msg: "Likely 6-min delay due to freight queue", ts: "5m", severity: "warning", impact: "Medium" },
  { id: 3, title: "Signal maintenance", msg: "Schedule C2 needs maintenance in 48h", ts: "15m", severity: "info", impact: "Low" }
];

export default function AIInsights() {
  return (
    <Box sx={{ overflowY: "auto" }}>
      <List>
        {insights.map((it) => (
          <ListItem key={it.id} alignItems="flex-start" sx={{ py: 1 }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: it.severity === "success" ? "success.main" : it.severity === "warning" ? "warning.main" : "info.main" }}>
                <Psychology />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={<Typography sx={{ fontWeight: 700 }}>{it.title}</Typography>}
              secondary={<Typography variant="body2" color="text.secondary">{it.msg}</Typography>}
            />
            <Box sx={{ ml: 1, display: "flex", flexDirection: "column", gap: 1, alignItems: "flex-end" }}>
              <Chip label={it.impact} size="small" />
              <Typography variant="caption" color="text.secondary">{it.ts}</Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
