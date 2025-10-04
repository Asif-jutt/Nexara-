import React from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";

function TrackingSection() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        px: 5,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 3,
          bgcolor: "#25131394",
          borderRadius: 3,
          maxWidth: 300,
          minHeight: 200,
          width: "100%",
          textAlign: "center",
          color: "white",
          ml: 4, // left margin
        }}
      >
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", color: "white", mb: 1 }}
        >
          TRACKING
        </Typography>

        <Typography
          variant="subtitle2"
          sx={{ mb: 2, color: "skyblue", fontWeight: 600 }}
        >
          RATE & SHIP
        </Typography>

        <TextField
          fullWidth
          label="Tracking ID"
          variant="outlined"
          InputLabelProps={{ style: { color: "white" } }}
          InputProps={{
            style: { color: "white" },
          }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "skyblue" },
              "&:hover fieldset": { borderColor: "white" },
              "&.Mui-focused fieldset": { borderColor: "skyblue" },
            },
          }}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{
            bgcolor: "skyblue",
            color: "black",
            fontWeight: "bold",
            py: 1,
            "&:hover": { bgcolor: "white", color: "black" },
          }}
        >
          TRACK
        </Button>

        <Typography
          variant="caption"
          sx={{ display: "block", mt: 2, color: "gray" }}
        >
          See the tracking ID on the shipping document. Help
        </Typography>
      </Paper>
    </Box>
  );
}

export default TrackingSection;
