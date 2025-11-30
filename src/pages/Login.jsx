import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Typography, MenuItem, Avatar, Grid } from '@mui/material';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import PeopleIcon from '@mui/icons-material/People';
import PercentIcon from '@mui/icons-material/Percent';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '', userType: 'user' });
  const [fadeIn, setFadeIn] = useState(false);
  const [showUsername, setShowUsername] = useState(false);
  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === form.email && u.password === form.password);
    if (user) {
      setShowUsername(true);
      onLogin(form.userType);
    } else {
      alert('Invalid username or password. Please sign up first.');
    }
  };
  // Collage images for hero section
  const collageImages = [
    'https://images.unsplash.com/photo-1498837167922-ddd27525d352',
    'https://images.unsplash.com/photo-1523473827532-4a8b2985f227',
    'https://images.unsplash.com/photo-1602810318229-f6d9c740d9c9',
  ];
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
        overflow: 'auto',
      }}
    >
      {/* Collage backdrop */}
      <Box sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        overflow: 'hidden',
        display: 'flex',
      }}>
        {/* Full-screen collage: images tiled and overlapped to cover entire screen */}
        {collageImages.map((img, i) => (
          <Box
            key={img}
            sx={{
              position: 'absolute',
              top: `${i * 0}%`,
              left: `${i * 33}%`,
              width: '100vw',
              height: '100vh',
              borderRadius: 0,
              boxShadow: '0 8px 32px 0 rgba(67,206,162,0.18)',
              overflow: 'hidden',
              opacity: 0.33 + 0.2 * i,
              filter: 'blur(0.1px) brightness(1)',
              transition: `opacity 0.7s ${0.2 + i * 0.2}s`,
            }}
          >
            <img
              src={img}
              alt={`donation collage ${i + 1}`}
              style={{ width: '100vw', height: '100vh', objectFit: 'cover', borderRadius: 0, position: 'absolute', top: 0, left: 0 }}
            />
          </Box>
        ))}
        {/* Soft gradient overlay for readability */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'linear-gradient(120deg, rgba(230,255,242,0.85) 0%, rgba(208,245,247,0.85) 100%)',
          zIndex: 2,
        }} />
      </Box>
      {/* Content overlay */}
      <Box sx={{
        position: 'relative',
        zIndex: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        width: '100vw',
      }}>
        <Box sx={{ width: '100%', maxWidth: 500, bgcolor: 'rgba(230,255,242,0.97)', borderRadius: 6, boxShadow: '0 8px 32px 0 rgba(67,206,162,0.15)', p: { xs: 2, sm: 4 }, mx: 'auto', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: '#009e60',
              mb: 2,
              fontSize: { xs: 28, sm: 36, md: 44 },
              textAlign: 'center',
              opacity: fadeIn ? 1 : 0,
              transform: fadeIn ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s 0.2s, transform 0.7s 0.2s',
            }}
          >
            CareConnect
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: '#388e3c',
              mb: 3,
              fontSize: { xs: 16, sm: 18, md: 20 },
              fontWeight: 500,
              textAlign: 'center',
              maxWidth: 420,
              opacity: fadeIn ? 1 : 0,
              transform: fadeIn ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s 0.4s, transform 0.7s 0.4s',
            }}
          >
            Connecting hearts through essential items. Join our community and make a difference today.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, mb: 3, flexWrap: 'wrap', justifyContent: 'center', opacity: fadeIn ? 1 : 0, transform: fadeIn ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s 0.6s, transform 0.7s 0.6s' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#e6fff2', px: 2, py: 1, borderRadius: 2, boxShadow: '0 2px 8px 0 rgba(67,206,162,0.10)' }}>
              <PercentIcon sx={{ color: '#009e60', fontSize: 24 }} />
              <Typography sx={{ fontWeight: 700, color: '#009e60', fontSize: 18 }}>0% platform fee</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#e6fff2', px: 2, py: 1, borderRadius: 2, boxShadow: '0 2px 8px 0 rgba(67,206,162,0.10)' }}>
              <VolunteerActivismIcon sx={{ color: '#009e60', fontSize: 24 }} />
              <Typography sx={{ fontWeight: 700, color: '#009e60', fontSize: 18 }}>Total Donations</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#e6fff2', px: 2, py: 1, borderRadius: 2, boxShadow: '0 2px 8px 0 rgba(67,206,162,0.10)' }}>
              <PeopleIcon sx={{ color: '#009e60', fontSize: 24 }} />
              <Typography sx={{ fontWeight: 700, color: '#009e60', fontSize: 18 }}>People Helped</Typography>
            </Box>
          </Box>
          <Box sx={{ width: '100%', bgcolor: '#e6fff2', borderRadius: 6, boxShadow: '0 8px 32px 0 rgba(67,206,162,0.15)', p: { xs: 2, sm: 4 }, mt: 2, boxSizing: 'border-box' }}>
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <TextField label="Username" name="email" value={form.email} onChange={handleChange} fullWidth sx={{ mb: 2, bgcolor: '#b2f7cc', borderRadius: 2, boxSizing: 'border-box' }} required />
              <TextField label="Password" name="password" type="password" value={form.password} onChange={handleChange} fullWidth sx={{ mb: 2, bgcolor: '#b2f7cc', borderRadius: 2, boxSizing: 'border-box' }} required />
              <TextField
                select
                label="Login as"
                name="userType"
                value={form.userType}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2, bgcolor: '#b2f7cc', borderRadius: 2, boxSizing: 'border-box' }}
              >
                <MenuItem value="user">User</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="coordinator">Coordinator</MenuItem>
              </TextField>
              <Button type="submit" variant="contained" fullWidth sx={{ fontWeight: 700, fontSize: 18, py: 1.5, borderRadius: 3, mt: 1, background: '#009e60', color: 'white', boxShadow: '0 2px 8px 0 rgba(67,206,162,0.15)' }}>Login</Button>
            </form>
            <Typography variant="body2" sx={{ mt: 3, color: '#009e60', textAlign: 'center' }}>
              Not signed in? <a href="#/signup" style={{ color: '#009e60', textDecoration: 'underline', fontWeight: 600 }}>Sign up</a>
            </Typography>
            {showUsername && (
              <Typography variant="body2" sx={{ mt: 2, color: '#388e3c', textAlign: 'center', fontWeight: 700 }}>
                Welcome, {form.email}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
