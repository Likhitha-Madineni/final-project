import { useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

import DonateItem from './components/DonateItem';
import LocationPicker from './components/LocationPicker';
import ItemList from './components/ItemList';
import RequestList from './components/RequestList';
import RequestForm from './components/RequestForm';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Admin from './pages/Admin';
import Coordinator from './pages/Coordinator';
import UserProfile from './pages/UserProfile';
import './App.css';

function App({ items, setItems, requests, setRequests, acceptedItems, setAcceptedItems, onLogout }) {
  // Collage images for dashboard backdrop
  const collageImages = [
    'https://images.unsplash.com/photo-1498837167922-ddd27525d352',
    'https://images.unsplash.com/photo-1523473827532-4a8b2985f227',
    'https://images.unsplash.com/photo-1602810318229-f6d9c740d9c9',
  ];
  const [tab, setTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);

  const handleDonate = (item) => {
    setLoading(true);
    setTimeout(() => {
      setItems([...items, item]);
      setSnackbar({ open: true, message: 'Donation listed successfully!', severity: 'success' });
      setLoading(false);
    }, 700);
  };

  const handleRequest = (item) => {
    setLoading(true);
    setTimeout(() => {
      setRequests([...requests, item]);
      setSnackbar({ open: true, message: 'Request submitted!', severity: 'success' });
      setLoading(false);
    }, 700);
  };

  // When a donation is claimed, add to acceptedItems
  const handleAcceptDonation = (item) => {
    setLoading(true);
    setTimeout(() => {
      setAcceptedItems([...acceptedItems, item]);
      setSnackbar({ open: true, message: 'Donation accepted!', severity: 'success' });
      setLoading(false);
    }, 700);
  };

  // ...existing code...
  // LocationPicker demo state removed

  // Simple hash-based routing for profile page
  const hash = window.location.hash;
  if (hash === '#/profile') {
    return <UserProfile />;
  }
  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Collage backdrop */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, overflow: 'hidden', display: 'flex' }}>
        {collageImages.map((img, i) => (
          <div
            key={img}
            style={{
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
              alt={`dashboard collage ${i + 1}`}
              style={{ width: '100vw', height: '100vh', objectFit: 'cover', borderRadius: 0, position: 'absolute', top: 0, left: 0 }}
            />
          </div>
        ))}
        {/* Soft gradient overlay for readability */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', background: 'linear-gradient(120deg, rgba(230,255,242,0.85) 0%, rgba(208,245,247,0.85) 100%)', zIndex: 2 }} />
      </div>
      {/* Content overlay */}
      <div style={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <NavBar tab={tab} setTab={setTab} onLogout={onLogout} />
        <div style={{ margin: '16px 0', textAlign: 'center', fontWeight: 600, color: '#388e3c', alignSelf: 'center' }}>Role: User</div>
        {/* ...existing code... */}
        {loading && <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(255,255,255,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CircularProgress size={60} /></div>}
        {tab === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <h1 style={{ textAlign: 'left', width: '100%', marginLeft: '58%' }}>Donate Food Items</h1>
            <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%', marginLeft: '18%' }}>
              <DonateItem onDonate={handleDonate} />
            </div>
          </div>
        )}
        {tab === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <RequestForm onRequest={handleRequest} />
            <RequestList requests={requests} items={items} />
          </div>
        )}
        {tab === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <h1 style={{ textAlign: 'center', width: '100%' }}>Available Donations</h1>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <ItemList items={items} onRequest={handleAcceptDonation} />
            </div>
          </div>
        )}
        {tab === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <h1 style={{ textAlign: 'center', width: '100%' }}>Accepted Donations</h1>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <ItemList items={acceptedItems} onRequest={() => {}} />
            </div>
          </div>
        )}
        <Snackbar open={snackbar.open} autoHideDuration={2000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
          <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
        <Footer />
      </div>
    </div>
  );
}

export default App
