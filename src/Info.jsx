import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import DescriptionIcon from '@mui/icons-material/Description';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import ScheduleIcon from '@mui/icons-material/Schedule';

const steps = [
  {
    icon: <DescriptionIcon sx={{ fontSize: 30, color: '#fff' }} />,
    title: 'Request a Quote',
    description:
      'Our logistics experts ensure smooth and hassle-free shipments from start to finish.',
    color: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
  },
  {
    icon: <AssignmentTurnedInIcon sx={{ fontSize: 30, color: '#fff' }} />,
    title: 'Provide Details',
    description:
      'Provide all necessary shipment details so our team can handle everything efficiently.',
    color: 'linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)',
  },
  {
    icon: <ScheduleIcon sx={{ fontSize: 30, color: '#fff' }} />,
    title: 'Schedule Pick-Up',
    description:
      'We schedule your shipment pick-up at a convenient time and ensure timely delivery.',
    color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
  },
];

export default function Detail() {
  return (
    <Box sx={{ py: 10, background: '#f5f5f5' }}>
      <Grid container spacing={4} justifyContent="center"  marginLeft="10px">
        {steps.map((step, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.8 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.3, type: 'spring', stiffness: 100 }}
              viewport={{ once: true }}
            >
              <Paper
                elevation={8}
                sx={{
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  borderRadius: 3,
                  width: 220,
                  minHeight: 180,
                  background: step.color,
                  color: '#fff',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px) scale(1.05)',
                    boxShadow: '0 15px 25px rgba(0,0,0,0.3)',
                  },
                }}
              >
                <Box sx={{ mb: 2}}>{step.icon}</Box>;
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: 13 }}>
                  {step.description}
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
