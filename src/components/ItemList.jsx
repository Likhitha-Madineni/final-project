import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography, Button, Chip, Box, Snackbar, Alert } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

export default function ItemList({ items, onRequest }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [quantity, setQuantity] = useState('');
  const [search, setSearch] = useState('');
  const handleClaim = (item) => {
    onRequest(item);
    setOpen(true);
  };
  // Filtering logic
  const filteredItems = items.filter(item => {
    const matchesCategory = category ? item.category === category : true;
    const matchesLocation = location ? item.location && item.location.toLowerCase().includes(location.toLowerCase()) : true;
    const matchesQuantity = quantity ? Number(item.quantity) >= Number(quantity) : true;
    const matchesSearch = search ? item.item && item.item.toLowerCase().includes(search.toLowerCase()) : true;
    return matchesCategory && matchesLocation && matchesQuantity && matchesSearch;
  });
  // Unique categories for dropdown
  const categories = Array.from(new Set(items.map(i => i.category).filter(Boolean)));
  return (
    <Box sx={{ flexGrow: 1, py: 2 }}>
      {/* Filters and search */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '8px', borderRadius: '6px', minWidth: 120 }}>
          <option value="">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={e => setLocation(e.target.value)}
          style={{ padding: '8px', borderRadius: '6px', minWidth: 120 }}
        />
        <input
          type="number"
          placeholder="Min Quantity"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          style={{ padding: '8px', borderRadius: '6px', minWidth: 120 }}
        />
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px', borderRadius: '6px', minWidth: 160 }}
        />
      </Box>
      {/* Responsive card grid for Food category */}
      {category === 'Food' ? (
        <Grid container spacing={2} justifyContent="center">
          {filteredItems.length === 0 && (
            <Typography variant="body1" sx={{ m: 2 }}>
              No donations available yet.
            </Typography>
          )}
          {filteredItems.map((item, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card sx={{ borderRadius: 3, boxShadow: 2, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', p: 1 }}>
                <Box sx={{ width: { xs: '100%', sm: 120 }, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f5f5', borderRadius: 2, overflow: 'hidden', mr: { sm: 2, xs: 0 }, mb: { xs: 1, sm: 0 } }}>
                  <img
                    src={item.imageUrl || 'https://via.placeholder.com/120?text=Food'}
                    alt={item.item || 'Food'}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
                <CardContent sx={{ flex: 1, p: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {item.item || item}
                  </Typography>
                  <Chip label={item.category || '-'} color="primary" size="small" sx={{ mb: 1 }} />
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Quantity:</strong> {item.quantity || '-'}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Location:</strong> {item.location || '-'}
                  </Typography>
                  {item.expiry && (
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Expiry:</strong> {item.expiry}
                    </Typography>
                  )}
                  <Button
                    variant="contained"
                    color="success"
                    fullWidth
                    sx={{ mt: 2, fontWeight: 700 }}
                    onClick={() => handleClaim(item)}
                  >
                    Claim This Donation
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={3} justifyContent="center">
          {filteredItems.length === 0 && (
            <Typography variant="body1" sx={{ m: 2 }}>
              No donations available yet.
            </Typography>
          )}
          {filteredItems.map((item, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    <CardGiftcardIcon sx={{ mr: 1, color: 'error.main' }} /> {item.item || item}
                  </Typography>
                  <Chip label="Available" color="success" size="small" sx={{ mb: 1 }} icon={<CheckCircleIcon />} />
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Quantity:</strong> {item.quantity || '-'}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Donor:</strong> {item.name || '-'}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Location:</strong> {item.location || '-'}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Category:</strong> {item.category || '-'}
                  </Typography>
                  {item.expiry && (
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Expiry:</strong> {item.expiry}
                    </Typography>
                  )}
                  <Button
                    variant="contained"
                    color="success"
                    fullWidth
                    sx={{ mt: 2, fontWeight: 700 }}
                    onClick={() => handleClaim(item)}
                  >
                    Claim This Donation
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      <Snackbar open={open} autoHideDuration={2000} onClose={() => setOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setOpen(false)} severity="success" sx={{ width: '100%' }}>
          Accepted!
        </Alert>
      </Snackbar>
    </Box>
  );
}
