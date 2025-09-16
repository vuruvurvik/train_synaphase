import React from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  Stack,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// Static train list
const trains = [
  { id: "T1", type: "Express", status: "On Time", delay: 0 },
  { id: "T2", type: "Freight", status: "Delayed", delay: 12 },
  { id: "T3", type: "Passenger", status: "Running", delay: 3 },
  { id: "T4", type: "Express", status: "On Time", delay: 0 },
];

// Timeline dataset
const trainTimeline = [
  { train: "T1", start: 60, end: 150, type: "Express", delay: 0 },
  { train: "T2", start: 90, end: 210, type: "Freight", delay: 12 },
  { train: "T3", start: 200, end: 280, type: "Passenger", delay: 3 },
  { train: "T4", start: 240, end: 360, type: "Express", delay: 0 },
];

// Transform for Recharts
const timelineData = trainTimeline.map((t) => ({
  train: t.train,
  start: t.start,
  duration: t.end - t.start,
  type: t.type,
  delay: t.delay,
}));

// Color map
const typeColors = {
  Express: "#2563eb", // blue
  Freight: "#f59e0b", // orange
  Passenger: "#10b981", // green
};

export default function TrainsPage() {
  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Trains
      </Typography>
      <Typography variant="body1" gutterBottom>
        Monitor train schedules, delays, and optimization status.
      </Typography>

      {/* Table of trains */}
      <TableContainer component={Paper} sx={{ mt: 3, borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Train ID</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Delay (min)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {trains.map((t) => (
              <TableRow key={t.id}>
                <TableCell>{t.id}</TableCell>
                <TableCell>{t.type}</TableCell>
                <TableCell>
                  <Chip
                    label={t.status}
                    color={
                      t.status === "On Time"
                        ? "success"
                        : t.status === "Delayed"
                        ? "error"
                        : "warning"
                    }
                  />
                </TableCell>
                <TableCell>{t.delay}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Timeline */}
      <Paper sx={{ mt: 4, p: 3, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Train Scheduling Timeline
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <Box sx={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={timelineData}
              margin={{ top: 20, right: 30, left: 60, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <YAxis
                dataKey="train"
                type="category"
                axisLine={false}
                tickLine={false}
              />
              <XAxis
                type="number"
                domain={[0, 400]}
                tickFormatter={(v) =>
                  `${Math.floor(v / 60)}:${(v % 60).toString().padStart(2, "0")}`
                }
              />
              <Tooltip
                formatter={(value, name, props) => {
                  if (name === "duration") {
                    const start = props.payload.start;
                    const end = start + value;
                    return [
                      `${Math.floor(start / 60)}:${(start % 60)
                        .toString()
                        .padStart(2, "0")} - ${Math.floor(end / 60)}:${(end % 60)
                        .toString()
                        .padStart(2, "0")}`,
                      "Schedule",
                    ];
                  }
                  return value;
                }}
              />
              <Bar dataKey="start" stackId="a" fill="transparent" />
              <Bar dataKey="duration" stackId="a">
                {timelineData.map((t, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={
                      t.delay > 0
                        ? "#ef4444" // red if delayed
                        : typeColors[t.type] || "#2563eb"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* Legend */}
        <Stack direction="row" spacing={3} justifyContent="center" mt={2}>
          <Box display="flex" alignItems="center" gap={1}>
            <Box sx={{ width: 16, height: 16, bgcolor: "#2563eb", borderRadius: 0.5 }} />
            <Typography variant="body2">Express</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1}>
            <Box sx={{ width: 16, height: 16, bgcolor: "#f59e0b", borderRadius: 0.5 }} />
            <Typography variant="body2">Freight</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1}>
            <Box sx={{ width: 16, height: 16, bgcolor: "#10b981", borderRadius: 0.5 }} />
            <Typography variant="body2">Passenger</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1}>
            <Box sx={{ width: 16, height: 16, bgcolor: "#ef4444", borderRadius: 0.5 }} />
            <Typography variant="body2">Delayed</Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
