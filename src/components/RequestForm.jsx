import React, { useState, useRef } from 'react';
import { Autocomplete, useJsApiLoader } from '@react-google-maps/api';
import { Box, TextField, Button, MenuItem, Grid, Typography, InputAdornment } from '@mui/material';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';

const urgencyLevels = [
  'Low - Within a week',
  'Medium - Within 2-3 days',
  'Urgent - ASAP',
];


export default function RequestForm({ onRequest }) {
  const [form, setForm] = useState({
    item: '',
    quantity: '',
    location: '', // address string
    lat: '',
    lng: '',
    urgency: urgencyLevels[1],
    contact: '',
    details: '',
  });
  const [locationError, setLocationError] = useState('');
  const autocompleteRef = useRef(null);
  const libraries = ['places'];
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyD-EXAMPLE-KEY-1234567890abcdefg', // Replace with your own key
    libraries,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Only allow Google suggestion
  const handlePlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place && place.geometry && place.formatted_address) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        setForm(f => ({
          ...f,
          location: place.formatted_address,
          lat,
          lng
        }));
        setLocationError('');
      } else {
        setLocationError('Please select a valid location from the suggestions.');
        setForm(f => ({ ...f, location: '', lat: '', lng: '' }));
      }
    }
  };

  // Validation: must have address, lat, lng
  const validateLocation = (form) => {
    return !!form.location && !!form.lat && !!form.lng;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocationError('');
    if (form.item && form.quantity && validateLocation(form)) {
      onRequest(form); // form includes address, lat, lng
      setForm({ item: '', quantity: '', location: '', lat: '', lng: '', urgency: urgencyLevels[1], contact: '', details: '' });
    } else {
      setLocationError('Please select a valid location from the suggestions.');
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 700, mx: 'auto', my: 2, bgcolor: 'background.paper', borderRadius: 3, boxShadow: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
        <EmojiPeopleIcon sx={{ mr: 1, color: 'warning.main' }} /> Request Food Items
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Food Item Needed *"
              name="item"
              value={form.item}
              onChange={handleChange}
              fullWidth
              required
              placeholder="e.g., Baby Formula, Fresh Vegetables"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Quantity Needed *"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              fullWidth
              required
              placeholder="Number of items"
              type="number"
              InputProps={{ inputProps: { min: 1 } }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            {isLoaded ? (
              <Autocomplete
                onLoad={ac => (autocompleteRef.current = ac)}
                onPlaceChanged={handlePlaceChanged}
              >
                <TextField
                  label="Location *"
                  name="location"
                  value={form.location}
                  fullWidth
                  required
                  placeholder="Search address or place"
                  error={!!locationError}
                  helperText={locationError}
                  InputProps={{ readOnly: true }}
                />
              </Autocomplete>
            ) : (
              <TextField
                label="Location *"
                name="location"
                value={form.location}
                fullWidth
                required
                placeholder="Loading Google Maps..."
                error={!!locationError}
                helperText={locationError}
                InputProps={{ readOnly: true }}
              />
            )}
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              label="Urgency Level"
              name="urgency"
              value={form.urgency}
              onChange={handleChange}
              fullWidth
            >
              {urgencyLevels.map((level) => (
                <MenuItem key={level} value={level}>{level}</MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Contact Info (Optional)"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              fullWidth
              placeholder="Phone or email for coordination"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Additional Details (Optional)"
              name="details"
              value={form.details}
              onChange={handleChange}
              fullWidth
              placeholder="Any specific requirements or context..."
            />
          </Grid>
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              startIcon={<EmojiPeopleIcon />}
              sx={{ mt: 2, fontWeight: 700 }}
            >
              Submit Request
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
