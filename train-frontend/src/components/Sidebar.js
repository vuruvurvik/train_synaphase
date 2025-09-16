import React from "react";
import {
  Drawer,
  Box,
  Toolbar,
  Avatar,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
} from "@mui/material";
import {
  Dashboard,
  BarChart,
  Train,
  Psychology,
  Settings,
} from "@mui/icons-material";
import { NavLink, useLocation } from "react-router-dom";

const drawerWidth = 260;

// Navigation items
const items = [
  { key: "dashboard", label: "Dashboard", icon: <Dashboard />, path: "/" },
  { key: "analytics", label: "Analytics", icon: <BarChart />, path: "/analytics" },
  { key: "trains", label: "Trains", icon: <Train />, path: "/trains" },
  { key: "ai", label: "AI Insights", icon: <Psychology />, path: "/insights" },
  { key: "settings", label: "Settings", icon: <Settings />, path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      PaperProps={{
        sx: {
          width: drawerWidth,
          borderRight: (t) => `1px solid ${t.palette.divider}`,
          bgcolor: "background.paper",
          px: 1,
        },
      }}
      sx={{ width: drawerWidth, flexShrink: 0 }}
    >
      {/* Brand header */}
      <Toolbar sx={{ display: "flex", alignItems: "center", gap: 2, px: 2 }}>
        <Avatar
          src="/railsynapse-logo.svg" // ✅ from public/
          variant="square"
          sx={{ width: 44, height: 44, bgcolor: "transparent" }}
        />
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            RailSynapse
          </Typography>
          <Typography variant="caption" color="text.secondary">
            AI Rail Control
          </Typography>
        </Box>
      </Toolbar>

      <Divider sx={{ my: 1 }} />

      {/* Nav list */}
      <Box sx={{ px: 1 }}>
        <List>
          {items.map((it) => {
            const active = location.pathname === it.path;
            return (
              <ListItemButton
                key={it.key}
                component={NavLink}
                to={it.path}
                sx={{
                  mb: 0.5,
                  borderRadius: 1,
                  "&.active, &:hover": {
                    bgcolor: (theme) => theme.palette.action.selected,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: active ? "primary.main" : "text.secondary",
                    minWidth: 36,
                  }}
                >
                  {it.icon}
                </ListItemIcon>
                <ListItemText
                  primary={it.label}
                  primaryTypographyProps={{ fontWeight: 700 }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Box sx={{ flex: 1 }} />

      <Divider />

      {/* System status */}
      <Box sx={{ p: 2 }}>
        <Tooltip title="System status">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              sx={{
                bgcolor: "success.main",
                width: 36,
                height: 36,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              OK
            </Avatar>
            <Box>
              <Typography variant="subtitle2">Operational</Typography>
              <Typography variant="caption" color="text.secondary">
                All sections nominal
              </Typography>
            </Box>
          </Box>
        </Tooltip>
      </Box>
    </Drawer>
  );
}
