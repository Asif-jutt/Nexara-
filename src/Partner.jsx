import React from "react";
import { Box, Typography, Grid, Paper, Container } from "@mui/material";
import { motion } from "framer-motion";

const logos = [
  {
    src: "https://nexaralogistics.vercel.app/logos/dhl.png",
    name: "DHL",
    url: "https://www.fedex.com"
  },
  {
    src: "https://nexaralogistics.vercel.app/logos/fedex.png",
    name: "FedEx",
    url: "https://www.dhl.com"
  },
  {
    src: "https://nexaralogistics.vercel.app/logos/ups.png",
    name: "UPS",
    url: "https://www.ups.com"
  },
  {
    src: "https://nexaralogistics.vercel.app/logos/kpmg.png",
    name: "KPMG",
    url: "https://www.tnt.com"
  },
];

export default function TrustedPartners() {
  return (
    <Box
      sx={{
        width: "100vw",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        maxHeight: "250px",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://plus.unsplash.com/premium_photo-1682320426424-42e9417438c2')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h3"
            sx={{
              color: "white",
              mb: 2,
              textAlign: "center",
              fontWeight: "bold",
              fontSize: { xs: "2rem", md: "3rem" },
            }}
          >
            Our Trusted Logistics Partners
          </Typography>
          
          <Typography
            variant="h6"
            sx={{
              color: "white",
              mb: 6,
              textAlign: "center",
              fontWeight: "normal",
              fontSize: { xs: "1rem", md: "1.25rem" },
              maxWidth: "600px",
              mx: "auto",
              px: 2,
            }}
          >
            Collaborating with industry leaders to deliver exceptional logistics solutions worldwide
          </Typography>
        </motion.div>

        <Grid container spacing={3} justifyContent="center">
          {logos.map((partner, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Paper
                  elevation={6}
                  sx={{
                    height: "140px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#61816e8e",
                    color:"white",
                    borderRadius: 3,
                    width: "100%",
                    width: "140px",
                    marginLeft:"80px",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 12px 20px rgba(0,0,0,0.2)",
                      background: "rgba(100, 89, 75, 1)",
                    },
                  }}
                  component="a"
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                    }}
                  >
                    <img
                      src={partner.src}
                      alt={partner.name}
                      style={{
                        maxHeight: "60px",
                        width: "120px",
                        objectFit: "contain",
                        marginBottom: "8px",
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "white",
                        fontWeight: "medium",
                        fontSize: "1.75rem",
                        mt: 1,
                      }}
                    >
                      {partner.name}
                    </Typography>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Additional small link/button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "white",
              textAlign: "center",
              mt: 6,
              cursor: "pointer",
              "&:hover": {
                color: "rgba(255,255,255,1)",
                textDecoration: "underline",
              },
            }}
            component="a"
            href="#partners"
            onClick={(e) => {
              e.preventDefault();
              // Add your click handler here
              console.log("View all partners clicked");
            }}
          >
            View all our partners and certifications →
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
}