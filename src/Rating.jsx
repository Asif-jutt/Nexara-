import React, { useEffect, useRef, useState } from "react";
import { Box, Paper, Typography, Avatar } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

function CountUpNumber({ end, duration = 2000, decimals = 0 }) {
  const [value, setValue] = useState(0);
  const rafRef = useRef();

  useEffect(() => {
    const start = performance.now();
    const from = 0;
    const to = Number(end);
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const current = from + (to - from) * progress;
      setValue(current);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [end, duration]);

  if (decimals === 0) {
    return <>{Math.floor(value).toLocaleString()}</>;
  }
  return <>{Number(value).toFixed(decimals)}</>;
}

export default function Stats() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: 160,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2, md: 6 },
      }}
    >
      {/* inline CSS for animations & small responsive tweaks */}
      <style>{`
        .stats-row { display:flex; gap:16px; align-items:center; justify-content:center; flex-wrap:nowrap; }
        .stats-card {
          width: 220px;
          min-height: 120px;
          padding: 16px;
          border-radius: 16px;
          background: #25131394; /* gray-800 */
          box-shadow: 0 8px 24px rgba(0,0,0,0.25);
          color: #fff;
          text-align: center;
          transform: translateY(10px);
          opacity: 0;
          transition: transform 400ms ease, opacity 400ms ease;
        }
        .stats-card:hover { transform: translateY(0) scale(1.02); box-shadow: 0 12px 30px rgba(0,0,0,0.35); }
        /* staggered reveal */
        .stats-card.show { transform: translateY(0); opacity: 1; }
        .delay-0 { transition-delay: 0.05s; }
        .delay-1 { transition-delay: 0.25s; }
        .delay-2 { transition-delay: 0.45s; }
        .small-avatar { width:48px; height:48px; border: 2px solid #facc15; }
        @media (max-width: 640px) {
          .stats-row { gap:12px; overflow-x:auto; padding-bottom:8px; }
          .stats-card { width: 180px; min-height:110px; padding:12px; }
        }
      `}</style>

      <div className="stats-row" role="group" aria-label="company stats">
        {/* Clients */}
        <CardWithDelay delayClass="delay-0">
          <Avatar
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="client"
            className="small-avatar"
            sx={{ mx: "auto", mb: 1 }}
          />
          <Typography component="div" sx={{ fontWeight: 700, fontSize: 20 }}>
            <CountUpNumber end={40000} duration={1800} />+
          </Typography>
          <Typography component="div" sx={{ color: "#94a3b8", mt: 0.5 }}>
            Clients
          </Typography>
        </CardWithDelay>

        {/* Experience */}
        <CardWithDelay delayClass="delay-1">
          <Typography component="div" sx={{ fontWeight: 700, fontSize: 20, mb: 0.5 }}>
            <CountUpNumber end={12} duration={1400} />+
          </Typography>
          <Typography component="div" sx={{ color: "#94a3b8" }}>
            Years of Experience
          </Typography>
        </CardWithDelay>

        {/* Rating */}
        <CardWithDelay delayClass="delay-2">
          <Typography component="div" sx={{ fontWeight: 700, fontSize: 20 }}>
            <CountUpNumber end={4.9} duration={1600} decimals={1} />/5
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5, mt: 0.5 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} sx={{ color: "#fbbf24", fontSize: 18 }} />
            ))}
          </Box>
          <Typography component="div" sx={{ color: "#94a3b8", mt: 0.5 }}>
            Customer Rating
          </Typography>
        </CardWithDelay>
      </div>
    </Box>
  );
}

/* helper component inside same file */
function CardWithDelay({ children, delayClass = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let t = setTimeout(() => {
      el?.classList.add("show");
    }, 50); // small initial
    return () => {
      clearTimeout(t);
    };
  }, []);

  return (
    <Paper
      ref={ref}
      elevation={0}
      className={`stats-card ${delayClass}`}
      sx={{
        background: "#1f2937",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0.5,
      }}
    >
      {children}
    </Paper>
  );
}
