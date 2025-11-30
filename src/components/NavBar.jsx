import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import EmojiFoodBeverageIcon from '@mui/icons-material/EmojiFoodBeverage';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function NavBar({ tab, setTab, onLogout }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const menuTabs = [
    { label: <span style={{ fontWeight: 700 }}>&#127873; Donate Food</span> },
    { label: <span style={{ fontWeight: 700 }}>&#129330; Request Food</span> },
    { label: <span style={{ fontWeight: 700 }}>&#129367; Browse Available</span> },
    { label: <span style={{ fontWeight: 700 }}>&#9989; Accepted Donations</span> },
  ];
  return (
    <AppBar position="fixed" elevation={4} sx={{
      width: '100vw', left: 0, right: 0, top: 0, zIndex: 1300,
      bgcolor: '#00a86b',
      boxShadow: '0 2px 8px 0 rgba(34,108,58,0.10)',
      height: { xs: 80, md: 100 },
    }}>
      <Toolbar sx={{ px: { xs: 1, md: 3 }, py: 2.5, minHeight: { xs: 72, md: 90 }, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EmojiFoodBeverageIcon sx={{ fontSize: 28, color: '#fff' }} />
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: 'white',
                letterSpacing: 2,
                fontFamily: 'Montserrat, Roboto, Arial, sans-serif',
                fontSize: { xs: 28, md: 40 },
                textShadow: '0 2px 8px rgba(34,108,58,0.18)',
                textTransform: 'uppercase',
                lineHeight: 1.1,
              }}
            >
              CareConnect
            </Typography>
            <Typography variant="subtitle2" sx={{ color: 'white', opacity: 0.8, fontSize: { xs: 11, md: 13 } }}>
              Connecting hearts through essential items
            </Typography>
          </Box>
        </Box>
        {isMobile ? (
          <>
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)} sx={{ ml: 2 }}>
              <MenuIcon sx={{ fontSize: 32 }} />
            </IconButton>
            <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
              <Box sx={{ width: 260, p: 2, bgcolor: '#236c3a', height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {menuTabs.map((tabObj, idx) => (
                  <Button
                    key={idx}
                    onClick={() => { setTab(idx); setDrawerOpen(false); }}
                    sx={{
                      color: 'white',
                      fontWeight: 700,
                      fontSize: 18,
                      textAlign: 'left',
                      borderRadius: 2,
                      mb: 1,
                      px: 2,
                      py: 1,
                      bgcolor: tab === idx ? '#388e3c' : 'transparent',
                      '&:hover': { bgcolor: '#388e3c', textDecoration: 'underline' },
                    }}
                  >
                    {tabObj.label}
                  </Button>
                ))}
                <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <IconButton color="inherit" href="#/profile">
                    <AccountCircleIcon sx={{ fontSize: 32, color: 'white' }} />
                  </IconButton>
                  <Button color="inherit" variant="outlined" sx={{ fontWeight: 700, borderColor: 'white', color: 'white', ml: 1 }} onClick={onLogout}>
                    Logout
                  </Button>
                </Box>
              </Box>
            </Drawer>
          </>
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, flexGrow: 1, justifyContent: 'center' }}>
            <Tabs
              value={tab}
              onChange={(e, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="secondary"
              sx={{
                '.MuiTab-root': {
                  fontWeight: 700,
                  fontSize: 18,
                  color: 'white',
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  transition: 'background 0.2s',
                  '&:hover': { bgcolor: '#388e3c', textDecoration: 'underline' },
                },
                '.Mui-selected': {
                  color: '#b2f7cc',
                  borderBottom: '3px solid #b2f7cc',
                  bgcolor: '#388e3c',
                },
              }}
              centered
            >
              {menuTabs.map((tabObj, idx) => (
                <Tab key={idx} label={tabObj.label} />
              ))}
            </Tabs>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 4 }}>
              <IconButton color="inherit" href="#/profile">
                <AccountCircleIcon sx={{ fontSize: 32, color: 'white' }} />
              </IconButton>
              <Button color="inherit" variant="outlined" sx={{ fontWeight: 700, borderColor: 'white', color: 'white' }} onClick={onLogout}>
                Logout
              </Button>
            </Box>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}