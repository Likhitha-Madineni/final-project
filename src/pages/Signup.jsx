import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';

export default function Signup({ onSignup }) {
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    if (form.email && form.password && form.name) {
      // Save user to localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      users.push({ email: form.email, password: form.password, name: form.name });
      localStorage.setItem('users', JSON.stringify(users));
      onSignup();
    }
  };
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f5f5' }}>
      <Paper sx={{ p: 4, maxWidth: 400 }} elevation={3}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Sign Up for CareConnect</Typography>
        <form onSubmit={handleSubmit}>
          <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth sx={{ mb: 2 }} required />
          <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth sx={{ mb: 2 }} required />
          <TextField label="Password" name="password" type="password" value={form.password} onChange={handleChange} fullWidth sx={{ mb: 2 }} required />
          <Button type="submit" variant="contained" color="success" fullWidth sx={{ fontWeight: 700 }}>Sign Up</Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2 }}>Already have an account? <a href="#/login">Login</a></Typography>
      </Paper>
    </Box>
  );
}
