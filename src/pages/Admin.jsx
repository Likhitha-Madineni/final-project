import { Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Grid, Card, CardContent, Chip, Avatar, Switch, FormControlLabel, Button } from '@mui/material';
import { useState } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import PaymentIcon from '@mui/icons-material/Payment';


const demoItems = [
  {
    item: "Bread",
    name: "John Doe",
    quantity: 10,
    location: "Downtown",
    category: "Food",
    expiry: "2025-10-10",
    transported: false,
  },
  {
    item: "T-Shirt",
    name: "Priya",
    quantity: 3,
    location: "Uptown",
    category: "Clothes",
    expiry: "-",
    transported: true,
  },
  {
    item: "Paracetamol",
    name: "Amit",
    quantity: 2,
    location: "Midtown",
    category: "Medicines",
    expiry: "2025-12-01",
    transported: false,
  },
  {
    item: "Rice",
    name: "Alice",
    quantity: 5,
    location: "Uptown",
    category: "Food",
    expiry: "2025-10-12",
    transported: true,
  },
  {
    item: "Jacket",
    name: "Bob",
    quantity: 1,
    location: "Midtown",
    category: "Clothes",
    expiry: "-",
    transported: false,
  },
  {
    item: "Cough Syrup",
    name: "Carol",
    quantity: 2,
    location: "Suburb",
    category: "Medicines",
    expiry: "2025-12-15",
    transported: false,
  },
];

const Admin = ({ items = [], acceptedItems = [], requests = [], onLogout, onPayment }) => {
  const [darkMode, setDarkMode] = useState(false);
  // Use demo data if items is empty
  // Force use of demo data for testing: always show demo data in admin dashboard
  const dataItems = demoItems;
  // Mark items as accepted if in acceptedItems
  const getStatus = (item) => {
    return acceptedItems.some(
      ai => ai.item === item.item && ai.name === item.name && ai.quantity === item.quantity
    ) ? 'Accepted' : 'Pending';
  };
  // Simulate transport status for demo
  const isTransported = (item) => item.transported;

  // Define pending, accepted, transported arrays
  const pending = dataItems.filter(item => getStatus(item) === 'Pending');
  const accepted = dataItems.filter(item => getStatus(item) === 'Accepted' && !isTransported(item));
  const transported = dataItems.filter(item => getStatus(item) === 'Accepted' && isTransported(item));
  const all = [...pending, ...accepted, ...transported];
  // Dashboard summary
  const total = dataItems.length;
  const pendingCount = pending.length;
  const acceptedCount = accepted.length;
  const transportedCount = transported.length;

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: darkMode ? '#222' : '#fafafa' }}>
      {/* Fixed header with gradient/brand color, 2 inch height */}
      <Box sx={{
        width: '100vw',
        px: 0,
        py: 0,
        background: darkMode ? 'linear-gradient(90deg, #236c3a 0%, #388e3c 100%)' : 'linear-gradient(90deg, #00a86b 0%, #43e8d8 100%)',
        boxShadow: 2,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1200,
        minHeight: 144,
        height: 144,
      }}>
        <Box sx={{ flex: 1 }} />
        <Box sx={{ flex: 2, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 900, color: 'white', letterSpacing: 2, fontFamily: 'Montserrat, Roboto, Arial, sans-serif', mb: 1, fontSize: { xs: 32, md: 44 } }}>CareConnect Admin Dashboard</Typography>
          <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 500, fontSize: { xs: 16, md: 20 }, mb: 0.5 }}>Role: Admin</Typography>
          <Typography variant="body2" sx={{ color: 'white', fontWeight: 400, fontSize: { xs: 14, md: 16 }, mb: 1 }}>
            Manage all necessary items: <b>Food, Clothes, Medicines</b>
          </Typography>
        </Box>
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2, pr: { xs: 2, md: 6 } }}>
          <FormControlLabel control={<Switch checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />} label="Dark Mode" sx={{ color: 'white', '.MuiTypography-root': { color: 'white' } }} />
          <Button color="inherit" variant="outlined" sx={{ fontWeight: 700, borderColor: 'white', color: 'white' }} onClick={onLogout}>
            Logout
          </Button>
          <Button color="primary" variant="contained" sx={{ fontWeight: 700, bgcolor: '#1976d2', color: 'white' }} startIcon={<PaymentIcon />} onClick={onPayment}>
            Payment Donation
          </Button>
        </Box>
      </Box>
      {/* Spacer for fixed header */}
      <Box sx={{ height: 144, width: '100vw' }} />
      {/* Modern stats cards */}
      <Grid container spacing={3} sx={{ mb: 4, mt: 0, px: { xs: 2, md: 8 }, justifyContent: 'center', alignItems: 'stretch' }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd', boxShadow: 4, borderRadius: 4, display: 'flex', alignItems: 'center', p: 3, minHeight: 120 }}>
            <Box sx={{ mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PaymentIcon sx={{ fontSize: 40, color: '#1976d2' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: '#1976d2', fontWeight: 700, mb: 0.5 }}>Total Donations</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#1976d2' }}>{total}</Typography>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fffde7', boxShadow: 4, borderRadius: 4, display: 'flex', alignItems: 'center', p: 3, minHeight: 120 }}>
            <Box sx={{ mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HourglassEmptyIcon sx={{ fontSize: 40, color: '#ff9800' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: '#ff9800', fontWeight: 700, mb: 0.5 }}>Pending</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#ff9800' }}>{pendingCount}</Typography>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e8f5e9', boxShadow: 4, borderRadius: 4, display: 'flex', alignItems: 'center', p: 3, minHeight: 120 }}>
            <Box sx={{ mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircleIcon sx={{ fontSize: 40, color: '#43a047' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: '#43a047', fontWeight: 700, mb: 0.5 }}>Accepted</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#43a047' }}>{acceptedCount}</Typography>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e0f7fa', boxShadow: 4, borderRadius: 4, display: 'flex', alignItems: 'center', p: 3, minHeight: 120 }}>
            <Box sx={{ mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LocalShippingIcon sx={{ fontSize: 40, color: '#00bcd4' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: '#00bcd4', fontWeight: 700, mb: 0.5 }}>Transported</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#00bcd4' }}>{transportedCount}</Typography>
            </Box>
          </Card>
        </Grid>
      </Grid>
      {/* Table section in card with padding and stripes */}
      <Box sx={{ px: { xs: 2, md: 8 }, pb: 6 }}>
        <Card sx={{ boxShadow: 4, borderRadius: 4, p: { xs: 2, md: 3 }, mt: 2 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Item</TableCell>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Donor</TableCell>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Quantity</TableCell>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Location</TableCell>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Category</TableCell>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ color: darkMode ? 'white' : 'black', fontWeight: 700 }}>Expiry/Validity</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {all.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center">No donations available.</TableCell>
                  </TableRow>
                )}
                {all.map((item, idx) => {
                  const status = isTransported(item)
                    ? 'Transported'
                    : getStatus(item) === 'Accepted'
                    ? 'Accepted'
                    : 'Pending';
                  let chipProps = { label: status, icon: null, color: 'default', sx: { fontWeight: 700, borderRadius: 8, px: 2, py: 0.5, fontSize: 16 } };
                  if (status === 'Pending') chipProps = { ...chipProps, color: 'warning', icon: <HourglassEmptyIcon /> };
                  if (status === 'Accepted') chipProps = { ...chipProps, color: 'success', icon: <CheckCircleIcon /> };
                  if (status === 'Transported') chipProps = { ...chipProps, color: 'info', icon: <LocalShippingIcon /> };
                  return (
                    <TableRow key={idx} sx={{ backgroundColor: idx % 2 === 0 ? (darkMode ? '#263238' : '#f7f7f7') : (darkMode ? '#222' : '#fff') }}>
                      <TableCell>{item.item}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ bgcolor: '#43a047', width: 28, height: 28, mr: 1 }}>
                            <PersonIcon fontSize="small" />
                          </Avatar>
                          {item.name}
                        </Box>
                      </TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell><Chip {...chipProps} /></TableCell>
                      <TableCell>{item.expiry || '-'}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Box>
    </Box>
  );
};

export default Admin;
