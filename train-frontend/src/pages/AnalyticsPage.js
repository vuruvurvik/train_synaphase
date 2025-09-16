import React from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from "recharts";

// Static dataset for demonstration
const performanceData = [
  { hour: "00:00", throughput: 90, delay: 4 },
  { hour: "02:00", throughput: 110, delay: 3 },
  { hour: "04:00", throughput: 70, delay: 5 },
  { hour: "06:00", throughput: 140, delay: 6 },
  { hour: "08:00", throughput: 180, delay: 8 },
  { hour: "10:00", throughput: 160, delay: 5 },
  { hour: "12:00", throughput: 200, delay: 3 },
];

const utilizationData = [
  { type: "Express", value: 45 },
  { type: "Freight", value: 30 },
  { type: "Passenger", value: 25 },
];

export default function AnalyticsPage() {
  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Analytics
      </Typography>
      <Typography variant="body1" gutterBottom>
        Explore throughput, delay trends, and utilization KPIs across the network.
      </Typography>

      <Grid container spacing={3} mt={2}>
        {/* Line chart for throughput/delay */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Throughput & Delay Trends
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="throughput" stroke="#2563eb" strokeWidth={3} />
                <Line type="monotone" dataKey="delay" stroke="#f59e0b" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Bar chart for train type utilization */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Train Type Distribution
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={utilizationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#06b6d4" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Additional section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Insights Summary
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="body2" paragraph>
              🚆 Morning hours (6–9 AM) show the highest congestion due to peak demand.
            </Typography>
            <Typography variant="body2" paragraph>
              📊 Express trains account for 45% of traffic, while freight has the highest delays.
            </Typography>
            <Typography variant="body2" paragraph>
              ⚡ Optimization opportunities exist by rerouting freight during off-peak windows.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
