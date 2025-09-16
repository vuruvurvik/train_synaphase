// components/PerformanceCharts.js
import React from "react";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, Line, Legend } from "recharts";

/**
 * PerformanceCharts: area+line charts for throughput, delay, punctuality.
 * Uses static data for demo.
 */
const data = [
  { time: "06:00", throughput: 120, delay: 3.2, punctuality: 96 },
  { time: "07:00", throughput: 140, delay: 4.1, punctuality: 95 },
  { time: "08:00", throughput: 180, delay: 6.0, punctuality: 92 },
  { time: "09:00", throughput: 165, delay: 5.0, punctuality: 93 },
  { time: "10:00", throughput: 150, delay: 3.8, punctuality: 95 },
  { time: "11:00", throughput: 158, delay: 3.1, punctuality: 97 }
];

export default function PerformanceCharts() {
  const [tab, setTab] = React.useState(0);

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 1 }}>
        <Tabs value={tab} onChange={(e, v) => setTab(v)} textColor="primary" indicatorColor="primary">
          <Tab label="Throughput" />
          <Tab label="Delay" />
          <Tab label="Punctuality" />
        </Tabs>
      </Box>

      <Box sx={{ flex: 1 }}>
        {tab === 0 && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="through" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c4dff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#7c4dff" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.08} />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="throughput" stroke="#7c4dff" fill="url(#through)" name="Throughput" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {tab === 1 && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="delayGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff9800" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ff9800" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.08} />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="delay" stroke="#ff9800" fill="url(#delayGrad)" name="Avg Delay (min)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {tab === 2 && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="punct" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#26c6da" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#26c6da" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.08} />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="punctuality" stroke="#26c6da" fill="url(#punct)" name="Punctuality (%)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </Box>
    </Box>
  );
}
