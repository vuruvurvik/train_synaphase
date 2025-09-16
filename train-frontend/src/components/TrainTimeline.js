// components/TrainTimeline.js
import React from "react";
import { Box, Typography } from "@mui/material";

/**
 * TrainTimeline (Gantt-like) simplified visualization
 * For a professional implementation we'd use a canvas/SVG Gantt library.
 * Here we provide a compact, accessible table + timeline bars using CSS.
 */

// Mock scheduled usages across resources: each has start, duration, resource
const mock = [
  { train: "E101", segments: [{ res: "R1", start: 0, p: 5 }, { res: "R2", start: 8, p: 6 }] },
  { train: "L205", segments: [{ res: "R1", start: 3, p: 4 }, { res: "R2", start: 12, p: 5 }] },
  { train: "F301", segments: [{ res: "R1", start: 10, p: 6 }] }
];

export default function TrainTimeline() {
  // compute time window
  const times = [];
  mock.forEach((t) => t.segments.forEach((s) => times.push(s.start + s.p)));
  const horizon = Math.max(...times, 30);

  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Box sx={{ width: 160 }}>
        {mock.map((t) => (
          <Box key={t.train} sx={{ py: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{t.train}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ position: "relative", height: mock.length * 48 }}>
          {/* horizontal grid */}
          {Array.from({ length: Math.ceil(horizon / 5) + 1 }).map((_, i) => (
            <Box key={i} sx={{ position: "absolute", left: `${(i * 5 * 100) / horizon}%`, top: 0, bottom: 0, width: 1, bgcolor: "divider", opacity: 0.06 }} />
          ))}

          {mock.map((t, idx) => (
            <Box key={t.train} sx={{ position: "absolute", left: 0, right: 0, top: idx * 48 + 8 }}>
              {t.segments.map((s, jdx) => {
                const left = (s.start * 100) / horizon;
                const width = (s.p * 100) / horizon;
                return (
                  <Box key={jdx} sx={{ position: "absolute", left: `${left}%`, width: `${width}%`, height: 32, bgcolor: "primary.main", borderRadius: 1, color: "white", p: 0.75, fontSize: 12, display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{s.res}</Typography>
                    <Typography variant="caption" color="rgba(255,255,255,0.9)">{s.p}m</Typography>
                  </Box>
                );
              })}
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
          {Array.from({ length: Math.ceil(horizon / 5) + 1 }).map((_, i) => (
            <Typography key={i} variant="caption" sx={{ width: `${100 / (Math.ceil(horizon / 5) + 1)}%`, textAlign: "center" }}>{i * 5}m</Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
