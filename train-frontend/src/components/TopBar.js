// components/TopBar.js
import React from "react";
import { AppBar, Toolbar, Typography, Box, IconButton, Badge, Avatar, Tooltip } from "@mui/material";
import { Notifications, Sync, Brightness4, Brightness7 } from "@mui/icons-material";
import PropTypes from "prop-types";

export default function TopBar({ mode, onToggleTheme }) {
  return (
    <AppBar position="static" color="transparent" sx={{ borderBottom: (t) => `1px solid ${t.palette.divider}`, bgcolor: "transparent", boxShadow: "none" }}>
      <Toolbar sx={{ minHeight: 72, px: { xs: 1, md: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Section Control — Dashboard
          </Typography>
          <Typography variant="caption" color="text.secondary">Real-time decision support</Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="Sync telemetry">
            <IconButton><Sync /></IconButton>
          </Tooltip>

          <Tooltip title="Toggle theme">
            <IconButton onClick={onToggleTheme}>{mode === "dark" ? <Brightness7 /> : <Brightness4 />}</IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton>
              <Badge badgeContent={4} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Operator">
            <IconButton>
              <Avatar sx={{ width: 36, height: 36 }}>OP</Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

TopBar.propTypes = {
  mode: PropTypes.string,
  onToggleTheme: PropTypes.func
};
