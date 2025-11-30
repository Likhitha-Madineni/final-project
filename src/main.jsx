
import React, { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';


import Admin from './pages/Admin.jsx';
import Coordinator from './pages/Coordinator.jsx';



function Root() {
  const [auth, setAuth] = useState(false);
  const [userType, setUserType] = useState('user');
  const [route, setRoute] = useState(window.location.hash.replace('#/', '') || 'login');

  // Demo data for first load
  const demoItems = [
    { item: 'Rice Bags', category: 'Grains', quantity: 10, name: 'Alice', location: 'Hyderabad', expiry: '15-10-2025' },
    { item: 'Canned Beans', category: 'Canned Goods', quantity: 20, name: 'Bob', location: 'Secunderabad', expiry: '20-10-2025' },
    { item: 'Milk Packets', category: 'Beverages', quantity: 15, name: 'Charlie', location: 'Gachibowli', expiry: '12-10-2025' }
  ];
  const demoAccepted = [demoItems[0]];
  const demoRequests = [
    { item: 'Rice Bags', quantity: 2, name: 'David', location: 'Madhapur' }
  ];

  const [items, setItems] = useState(demoItems);
  const [requests, setRequests] = useState(demoRequests);
  const [acceptedItems, setAcceptedItems] = useState(demoAccepted);

  React.useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.replace('#/', '') || 'login');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleLogout = () => {
    setAuth(false);
    setUserType('user');
    setRoute('login');
  };

  if (!auth) {
    if (route === 'signup') return <Signup onSignup={() => setAuth(true)} />;
    return <Login onLogin={utype => { setUserType(utype); setAuth(true); }} />;
  }
  if (userType === 'admin') return <Admin items={items} acceptedItems={acceptedItems} requests={requests} onLogout={handleLogout} />;
  if (userType === 'coordinator') return <Coordinator acceptedItems={acceptedItems} onLogout={handleLogout} />;
  return <App
    items={items}
    setItems={setItems}
    requests={requests}
    setRequests={setRequests}
    acceptedItems={acceptedItems}
    setAcceptedItems={setAcceptedItems}
    onLogout={handleLogout}
  />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
