import React from 'react';
import { Box, Typography, Grid, Divider } from '@mui/material';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import FavoriteIcon from '@mui/icons-material/Favorite';

export default function Footer() {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: "40px",
        bgcolor: "#fafafa",
        color: "#333",
        borderTop: "1px solid #e0e0e0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: { xs: "0.85rem", md: "1rem" },
        boxShadow: "0 -1px 4px rgba(0,0,0,0.03)",
        zIndex: 10,
      }}
      component="footer"
    >
      <Typography sx={{ textAlign: "center", width: "100%" }}>
        © 2024 CareConnect – Connecting hearts through essential items.
      </Typography>
    </Box>
  );
}
