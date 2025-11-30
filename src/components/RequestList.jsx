import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography, Button, Chip, Box, Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemText } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';

function getUrgencyColor(urgency) {
  if (!urgency) return 'default';
  if (urgency.toLowerCase().includes('urgent')) return 'error';
  if (urgency.toLowerCase().includes('medium')) return 'warning';
  return 'info';
}

export default function RequestList({ requests, items }) {
  const [open, setOpen] = useState(false);
  const [selectedReq, setSelectedReq] = useState(null);
  const handleHelpClick = (req) => {
    setSelectedReq(req);
    setOpen(true);
  };
  // Show all donations regardless of matching
  const matchingDonations = items || [];
  return (
    <Box sx={{ flexGrow: 1, py: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Current Requests <Chip label={requests.length + ' active'} color="primary" size="small" sx={{ ml: 1 }} />
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {requests.length === 0 && (
          <Typography variant="body1" sx={{ m: 2 }}>
            No requests yet.
          </Typography>
        )}
        {requests.map((req, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  <AssignmentIcon sx={{ mr: 1, color: 'primary.main' }} /> {req.item || req}
                </Typography>
                <Chip label={req.urgency || 'Low'} color={getUrgencyColor(req.urgency)} size="small" sx={{ mb: 1 }} />
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>Quantity:</strong> {req.quantity || '-'}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>Requested by:</strong> {req.contact || 'Anonymous'}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>Location:</strong> {req.location || '-'}
                </Typography>
                {req.details && (
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Details:</strong> {req.details}
                  </Typography>
                )}
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2, fontWeight: 700 }}
                  onClick={() => handleHelpClick(req)}
                >
                  Help with This Request
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Available Donations</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            These donations are ready to be claimed for this request:
          </Typography>
          <List>
            {matchingDonations.length === 0 ? (
              <ListItem>
                <ListItemText primary="No matching donations found." />
              </ListItem>
            ) : (
              matchingDonations.map((don, idx) => (
                <ListItem key={idx} divider>
                  <ListItemText
                    primary={don.item}
                    secondary={`Quantity: ${don.quantity}, Donor: ${don.name}, Location: ${don.location}, Category: ${don.category}`}
                  />
                </ListItem>
              ))
            )}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="primary" variant="contained">Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
