// components/Recommendations.js
import React from "react";
import { List, ListItem, ListItemText, Button, Box, Typography, Divider } from "@mui/material";

/**
 * Recommendations: shows AI recommendations with reason and impact, apply/simulate
 */

const recs = [
  { id: "r1", title: "Hold L205 at Loop2 for 3m", reason: "Avoid cascade delay; saves 8 weighted-minutes", impact: "High" },
  { id: "r2", title: "Reroute E101 via B2", reason: "Frees platform 3 for late express", impact: "Medium" }
];

export default function Recommendations() {
  return (
    <List>
      {recs.map((r) => (
        <Box key={r.id} sx={{ mb: 2 }}>
          <ListItem sx={{ alignItems: "flex-start" }}>
            <ListItemText
              primary={<Typography sx={{ fontWeight: 800 }}>{r.title}</Typography>}
              secondary={<Typography variant="body2" color="text.secondary">{r.reason}</Typography>}
            />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Button variant="contained" size="small">Apply</Button>
              <Button variant="outlined" size="small">Simulate</Button>
            </Box>
          </ListItem>
          <Divider />
        </Box>
      ))}
    </List>
  );
}
