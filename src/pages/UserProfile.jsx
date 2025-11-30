import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Typography, Paper, Grid, Card, CardContent } from '@mui/material';

export default function UserProfile() {
  const [profile, setProfile] = useState({ name: '', phone: '', email: '', location: '' });
  const [editing, setEditing] = useState(false);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    // Load profile from localStorage
    const user = JSON.parse(localStorage.getItem('profile') || '{}');
    setProfile(user);
    // Load donations from localStorage
    const allDonations = JSON.parse(localStorage.getItem('donations') || '[]');
    // Filter donations by user email
    if (user.email) {
      setDonations(allDonations.filter(d => d.email === user.email));
    }
  }, []);

  const handleChange = e => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleEdit = () => setEditing(true);
  const handleSave = () => {
    localStorage.setItem('profile', JSON.stringify(profile));
    setEditing(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', py: 4 }}>
      <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', mb: 4 }} elevation={3}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>User Profile</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField label="Name" name="name" value={profile.name} onChange={handleChange} fullWidth disabled={!editing} sx={{ mb: 2 }} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Phone Number" name="phone" value={profile.phone} onChange={handleChange} fullWidth disabled={!editing} sx={{ mb: 2 }} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Email" name="email" value={profile.email} onChange={handleChange} fullWidth disabled={!editing} sx={{ mb: 2 }} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Location" name="location" value={profile.location} onChange={handleChange} fullWidth disabled={!editing} sx={{ mb: 2 }} />
          </Grid>
        </Grid>
        {!editing ? (
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleEdit}>Edit Profile</Button>
        ) : (
          <Button variant="contained" color="success" sx={{ mt: 2 }} onClick={handleSave}>Save Changes</Button>
        )}
      </Paper>
      <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }} elevation={2}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Past Donations</Typography>
        {donations.length === 0 ? (
          <Typography variant="body1">No past donations found.</Typography>
        ) : (
          <Grid container spacing={2}>
            {donations.map((donation, idx) => (
              <Grid item xs={12} key={idx}>
                <Card sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="subtitle1"><b>Item:</b> {donation.item}</Typography>
                    <Typography variant="body2"><b>Category:</b> {donation.category}</Typography>
                    <Typography variant="body2"><b>Quantity:</b> {donation.quantity}</Typography>
                    <Typography variant="body2"><b>Location:</b> {donation.location}</Typography>
                    {donation.expiry && <Typography variant="body2"><b>Expiry:</b> {donation.expiry}</Typography>}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  );
}
