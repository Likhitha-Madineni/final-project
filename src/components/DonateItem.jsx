import React, { useState } from 'react';
import { Box, TextField, Button, MenuItem, Grid, Typography, InputAdornment, Card } from '@mui/material';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import { useRef } from 'react';
import OSMLocationPicker from './OSMLocationPicker';
import donationImage from '../assets/login/food_donation.jpg';

const categories = [
  'Food',
  'Medicine',
  'Clothes',
];
function DonateItem({ onDonate }) {
  const [form, setForm] = useState({
    item: '',
    category: categories[0],
    quantity: '',
    name: '',
    location: '', // address string
    lat: '',
    lng: '',
    expiry: '',
    pickupTime: '', // new field
  });
  const [locationError, setLocationError] = useState('');

  // Auto-detect location using Geolocation API
  React.useEffect(() => {
    if (!form.location) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords;
          // Use Google Maps Geocoding API to get address
          try {
            const response = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyD-EXAMPLE-KEY-1234567890abcdefg`
            );
            const data = await response.json();
            if (data.results && data.results[0]) {
              setForm(f => ({ ...f, location: data.results[0].formatted_address }));
              setMapCoords({ lat: latitude, lng: longitude });
            }
          } catch (e) {
            // Ignore errors
          }
        });
      }
    }
  }, [form.location]);

  // Geocode location to get map coordinates whenever location changes
  React.useEffect(() => {
    const fetchCoords = async () => {
      if (!form.location) return;
      const apiKey = 'AIzaSyD-EXAMPLE-KEY-1234567890abcdefg';
      const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(form.location)}&key=${apiKey}`;
      try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.status === 'OK' && data.results.length > 0) {
          const loc = data.results[0].geometry.location;
          setMapCoords({ lat: loc.lat, lng: loc.lng });
        }
      } catch {
        setMapCoords(null);
      }
    };
    fetchCoords();
  }, [form.location]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Set location from OSM picker
  const handleOSMLocation = ({ address, lat, lng }) => {
    setForm(f => ({ ...f, location: address, lat, lng }));
    setLocationError('');
  };

  // Validation: must have address, lat, lng
  const validateLocation = (form) => {
    return !!form.location && !!form.lat && !!form.lng;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocationError('');
    if (form.item && form.quantity && form.name && validateLocation(form)) {
      onDonate(form); // form includes pickupTime
      setForm({ item: '', category: categories[0], quantity: '', name: '', location: '', lat: '', lng: '', expiry: '', pickupTime: '' });
      setMapCoords(null);
    } else {
      setLocationError('Please select a valid location from the suggestions.');
    }
  };

  // Fixed Unsplash images for each category
  const categoryImages = {
    Food: 'https://media.istockphoto.com/photos/donation-box-with-food-on-old-wooden-background-picture-id1218623873?b=1&k=20&m=1218623873&s=170667a&w=0&h=gNJauUBmJz9BepwQwIbmKtIcsfq1xyBlUkfbZbY7B58=',
    Clothes: 'https://th.bing.com/th/id/R.666b79c9b7a8c0eeb1a65ec993a7757c?rik=KQBHNaoUB1aRjQ&riu=http%3a%2f%2fwww.kidsintransitiontoschool.org%2fwp-content%2fuploads%2f2015%2f12%2fdonation-clothes-1170x780.jpg&ehk=XetBQnRVSD5j6AsWJbcI5p6ihPQc3S5XRkQVi5ek194%3d&risl=&pid=ImgRaw&r=0',
    Medicine: 'https://vistapointe.net/images/medication-wallpaper-14.jpg',
  };
  const getBannerUrl = (cat) => categoryImages[cat] || categoryImages['Food'];

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: { xs: 'column', md: 'row' },
      alignItems: 'center',
      justifyContent: { xs: 'center', md: 'flex-start' },
      width: '100%',
      minHeight: '70vh',
      py: { xs: 2, md: 6 },
      px: { xs: 1, md: 4 },
      gap: 4,
      fontFamily: 'Roboto, Arial, sans-serif',
    }}>
      <Card
        sx={{
          flex: 1,
          minHeight: { xs: 400, md: 520 },
          maxWidth: { xs: '100%', md: 520 },
          height: '100%',
          boxShadow: 6,
          borderRadius: 5,
          overflow: 'hidden',
          p: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transition: 'box-shadow 0.3s',
          '&:hover': { boxShadow: 12 },
          bgcolor: '#e6fff2',
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: { xs: 220, md: '100%' },
            minHeight: 220,
            objectFit: 'cover',
            objectPosition: 'center',
            borderRadius: 5,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={getBannerUrl(form.category)}
            alt={form.category + ' donation'}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '5px',
              display: 'block',
              filter: 'brightness(0.92)',
              transition: '0.3s',
            }}
          />
          {/* Overlay for readability */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              bgcolor: 'rgba(255,255,255,0.13)',
              zIndex: 2,
              pointerEvents: 'none',
              borderRadius: 5,
            }}
          />
        </Box>
      </Card>
      <Card
        sx={{
          flex: 1,
          maxWidth: { xs: '100%', md: 500 },
          boxShadow: 6,
          borderRadius: 5,
          p: { xs: 2, md: 4 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          bgcolor: 'background.paper',
          transition: 'box-shadow 0.3s',
          '&:hover': { boxShadow: 12 },
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700, color: '#388e3c', fontFamily: 'inherit', fontSize: { xs: 24, md: 32 } }}>
          <CardGiftcardIcon sx={{ mr: 1, color: 'error.main', fontSize: 32 }} /> Donate Essential Items
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Item Name *"
                name="item"
                value={form.item}
                onChange={handleChange}
                fullWidth
                required
                placeholder="e.g., Rice, Paracetamol, Jacket"
                sx={{ fontSize: 18, borderRadius: 3, bgcolor: '#f5fff7', mb: 2 }}
                InputProps={{ style: { fontSize: 18, padding: '16px' } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                label="Category *"
                name="category"
                value={form.category}
                onChange={handleChange}
                fullWidth
                required
                sx={{ fontSize: 18, borderRadius: 3, bgcolor: '#f5fff7', mb: 2 }}
                InputProps={{ style: { fontSize: 18, padding: '16px' } }}
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat} sx={{ fontSize: 18 }}>{cat}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Quantity *"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                fullWidth
                required
                placeholder="Number of items"
                type="number"
                InputProps={{ inputProps: { min: 1 }, style: { fontSize: 18, padding: '16px' } }}
                sx={{ fontSize: 18, borderRadius: 3, bgcolor: '#f5fff7', mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Your Name *"
                name="name"
                value={form.name}
                onChange={handleChange}
                fullWidth
                required
                placeholder="Your first name or initials"
                sx={{ fontSize: 18, borderRadius: 3, bgcolor: '#f5fff7', mb: 2 }}
                InputProps={{ style: { fontSize: 18, padding: '16px' } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" sx={{ mb: 1, fontSize: 18, color: '#388e3c', fontWeight: 600 }}>
                Location *
              </Typography>
              <OSMLocationPicker onChange={handleOSMLocation} />
              {locationError && (
                <Typography color="error" variant="body2">{locationError}</Typography>
              )}
            </Grid>
            {form.category === 'Food' || form.category === 'Medicine' ? (
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Expiry Date (Optional)"
                  name="expiry"
                  value={form.expiry}
                  onChange={handleChange}
                  fullWidth
                  placeholder="dd-mm-yyyy"
                  InputProps={{ endAdornment: <InputAdornment position="end">📅</InputAdornment>, style: { fontSize: 18, padding: '16px' } }}
                  sx={{ fontSize: 18, borderRadius: 3, bgcolor: '#f5fff7', mb: 2 }}
                />
              </Grid>
            ) : null}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Preferred Pickup Time"
                name="pickupTime"
                type="datetime-local"
                value={form.pickupTime}
                onChange={handleChange}
                fullWidth
                InputLabelProps={{ shrink: true }}
                sx={{ fontSize: 18, borderRadius: 3, bgcolor: '#f5fff7', mb: 2 }}
                InputProps={{ style: { fontSize: 18, padding: '16px' } }}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                color="success"
                size="large"
                fullWidth
                startIcon={<CardGiftcardIcon />}
                sx={{ mt: 2, fontWeight: 700, fontSize: 20, borderRadius: 3, boxShadow: 2, transition: 'box-shadow 0.3s', bgcolor: '#43a047', '&:hover': { boxShadow: 6, bgcolor: '#388e3c' } }}
              >
                List My Donation
              </Button>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Box>
  );
}

export default DonateItem;

