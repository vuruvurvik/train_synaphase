import React from "react";
import {
  Box,
  Typography,
  Paper,
  FormControlLabel,
  Switch,
  Divider,
} from "@mui/material";

export default function SettingsPage() {
  const [realTime, setRealTime] = React.useState(true);

  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Settings
      </Typography>
      <Typography variant="body1" gutterBottom>
        Customize your RailSynapse preferences and system behavior.
      </Typography>

      <Paper sx={{ mt: 3, p: 3, borderRadius: 3 }}>
        <Typography variant="h6" gutterBottom>
          General Settings
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <FormControlLabel
          control={
            <Switch
              checked={realTime}
              onChange={() => setRealTime(!realTime)}
              color="primary"
            />
          }
          label="Enable RealTime Updates"
        />
      </Paper>
    </Box>
  );
}
