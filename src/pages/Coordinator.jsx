import { Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Grid, Card, CardContent, Chip, Avatar, Button, Snackbar, Alert, Switch, FormControlLabel } from '@mui/material';
import { Divider } from '@mui/material';
import { useState } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import PersonIcon from '@mui/icons-material/Person';


const demoAcceptedItems = [
  {
    item: "Bread",
    name: "John Doe",
    quantity: 10,
    location: "Downtown",
    category: "Bakery",
    expiry: "2025-10-10",
    transported: false,
  },
  {
    item: "Rice",
    name: "Alice",
    quantity: 5,
    location: "Uptown",
    category: "Grains",
    expiry: "2025-10-12",
    transported: true,
  },
];


const Coordinator = ({ acceptedItems = [], onLogout }) => {
  const [transported, setTransported] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [snackbar, setSnackbar] = useState(false);
  const [scheduledPickups, setScheduledPickups] = useState({});
  // Use demo data if acceptedItems is empty
  const items = (acceptedItems && acceptedItems.length > 0) ? acceptedItems : demoAcceptedItems;

  const handleTransport = (item) => {
    setTransported([...transported, item]);
    item.transported = true;
    setSnackbar(true);
  };

  const handleSchedulePickup = (item) => {
    const time = prompt('Enter scheduled pickup/delivery time (YYYY-MM-DD HH:mm):', item.pickupTime || '');
    if (time) {
      const updated = { ...scheduledPickups, [item.item + item.name]: time };
      setScheduledPickups(updated);
      localStorage.setItem('scheduledPickups', JSON.stringify(updated));
      setSnackbar('Pickup scheduled and donor notified!');
    }
  };

  const total = items.length;
  const deliveredCount = items.filter(i => transported.includes(i) || i.transported).length;
  const pendingCount = total - deliveredCount;

  return (
    <Box
      sx={{
        flexGrow: 1,
        py: 2,
        px: { xs: 1, sm: 3 },
  minHeight: '100vh',
  bgcolor: darkMode ? '#222' : '#e8f5e9', // green light background
  backgroundImage: 'none',
  position: 'relative',
      }}
    >
      {/* Overlay for readability */}
  <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: darkMode ? 'rgba(34,34,34,0.7)' : 'rgba(232,245,233,0.85)', zIndex: 0 }} />
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: darkMode ? 'white' : '#388e3c', letterSpacing: 1 }}>Coordinator Dashboard</Typography>
            <Typography variant="subtitle1" sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 500 }}>Role: Coordinator</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <FormControlLabel control={<Switch checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />} label="Dark Mode" />
            <Button variant="contained" sx={{ fontWeight: 700, bgcolor: '#43a047', color: '#fff', boxShadow: 2, '&:hover': { bgcolor: '#388e3c' } }} onClick={onLogout}>
              Logout
            </Button>
          </Box>
        </Box>
        <Divider sx={{ mb: 3, bgcolor: '#a5d6a7', height: 3, borderRadius: 2 }} />
        {/* Dashboard summary cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ bgcolor: '#e8f5e9', border: '2px solid #43a047', boxShadow: 3, borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#388e3c', fontWeight: 600 }}>Total Assigned</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: '#43a047', mb: 1 }}>{total}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ bgcolor: '#f1f8e9', border: '2px solid #43a047', boxShadow: 3, borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#388e3c', fontWeight: 600 }}>Pending Delivery</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: '#ff7043', mb: 1 }}>{pendingCount}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ bgcolor: '#c8e6c9', border: '2px solid #43a047', boxShadow: 3, borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#388e3c', fontWeight: 600 }}>Delivered</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: '#388e3c', mb: 1 }}>{deliveredCount}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Divider sx={{ mb: 3, bgcolor: '#a5d6a7', height: 3, borderRadius: 2 }} />
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#388e3c', mb: 2 }}>Accepted Donations</Typography>
        <TableContainer component={Paper} sx={{ bgcolor: darkMode ? '#333' : '#e8f5e9', borderRadius: 3, boxShadow: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Item</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Donor</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Quantity</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Location</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Category</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Expiry</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Pickup Time</TableCell>
                <TableCell sx={{ color: darkMode ? 'white' : '#2e7d32', fontWeight: 700 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center">No accepted donations to transport.</TableCell>
                </TableRow>
              )}
              {items.map((item, idx) => {
                const isTransported = transported.includes(item) || item.transported;
                let chipProps = { label: isTransported ? 'Transported' : 'Accepted', icon: null, color: 'default', sx: { fontWeight: 700 } };
                if (!isTransported) chipProps = { ...chipProps, color: 'success', icon: <CheckCircleIcon /> };
                if (isTransported) chipProps = { ...chipProps, color: 'info', icon: <LocalShippingIcon /> };
                return (
                  <TableRow key={idx} sx={isTransported ? { backgroundColor: '#f1f8e9' } : {}}>
                    <TableCell>{item.item}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ bgcolor: '#43a047', width: 28, height: 28, mr: 1, color: '#fff' }}>
                          <PersonIcon fontSize="small" />
                        </Avatar>
                        <Typography sx={{ fontWeight: 600, color: '#2e7d32' }}>{item.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell><Chip {...chipProps} /></TableCell>
                    <TableCell>{item.expiry || '-'}</TableCell>
                    <TableCell>{item.pickupTime || '-'}</TableCell>
                    <TableCell>
                      {isTransported ? (
                        <Typography sx={{ color: '#388e3c', fontWeight: 700 }}>Delivered</Typography>
                      ) : (
                        <>
                          <Button variant="contained" sx={{ bgcolor: '#43a047', color: '#fff', fontWeight: 700, boxShadow: 1, '&:hover': { bgcolor: '#388e3c' } }} onClick={() => handleTransport(item)}>
                            Mark as Delivered
                          </Button>
                          <Button variant="outlined" sx={{ ml: 1, fontWeight: 700, color: '#388e3c', borderColor: '#388e3c' }} onClick={() => handleSchedulePickup(item)}>
                            Schedule Pickup
                          </Button>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Snackbar open={!!snackbar} autoHideDuration={2000} onClose={() => setSnackbar(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
          <Alert onClose={() => setSnackbar(false)} severity="success" sx={{ width: '100%', bgcolor: '#43a047', color: '#fff' }}>
            {typeof snackbar === 'string' ? snackbar : 'Marked as Delivered!'}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}

export default Coordinator;
