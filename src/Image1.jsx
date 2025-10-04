import React from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import { motion } from "framer-motion";
import TrackingSection from "./HeroTrack.jsx";
import Stats from "./Rating.jsx";
function Home() {
  const bg =
    "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1598193957011-39b9f2916992?q=100&w=1920&auto=format&fit=crop')";

  return (
    <Box sx={{ width: "100%", overflowX: "hidden" }}>
      {/* Background Image */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          minHeight: "1050px",
          backgroundImage: bg,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: -1,
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          pt: { xs: "56px", sm: "64px" },
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 3, sm: 6, md: 12 },
          color: "white",
        }}
      >
        {/* Left Side Text with Animations */}
        <Box sx={{ maxWidth: 600 }}>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
              WE ARE BEST LOGISTIC COMPANY
            </Typography>
          </motion.div>

          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              STREAMLINE YOUR SHIPPING
            </Typography>
          </motion.div>

          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3 }}>
              WITH OUR CARGO SERVICES
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <Typography variant="body1" sx={{ fontSize: "1.2rem" }}>
              Simplify your shipping process and make it more efficient with our
              cargo services. From start to finish, we'll handle everything to
              ensure your cargo arrives safely.
            </Typography>
          </motion.div>
        </Box>
          <TrackingSection/>
      </Box>
      <section>
        <Stats/>
      </section>
    </Box>
  );
}

export default Home;
