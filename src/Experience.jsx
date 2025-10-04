import React from "react";
import { Box, Typography, Container, Grid } from "@mui/material";
import { motion } from "framer-motion";
import video1 from './assets/logistics (1).mp4';

export default function Experience() {
  return (
    <Box sx={{ width: "100%", position: "relative", overflow: "hidden", }}>
      <Box
        sx={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
          width: "500px",
          height: "500px",
          bgcolor: "#1976d2",
          borderRadius: "50%",
          opacity: 0.3,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-150px",
          right: "-150px",
          width: "600px",
          height: "600px",
          bgcolor: "#ff6f61",
          borderRadius: "50%",
          opacity: 0.3,
        }}
      />

      <Box sx={{ py: 10, width: "100%" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Box
                  component="video"
                  src={video1}
                  autoPlay
                  loop
                  muted
                  controls={false}
                  sx={{
                    width: "100%",
                    borderRadius: 5,
                    boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
                    border: "4px solid #1976d2",
                  }}
                />
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Box
                  sx={{
                    p: 4,
                    borderRadius: 5,
                    bgcolor: "linear-gradient(135deg, #ff6f61 0%, #1976d2 100%)",
                    color: "white",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
                  }}
                >
                  <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                    How It Works
                  </Typography>
                  <Typography variant="h5" sx={{ mb: 3 }}>
                    Simplify Your Shipping Experience
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    With Our Easy Step Process
                  </Typography>
                  <Typography variant="body1">
                    At Nexara Logistics, we provide personalized and efficient logistics solutions. 
                    Our expert team ensures seamless shipping experiences tailored to your needs.
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
