import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tabs,
  Tab,
  useMediaQuery
} from '@mui/material';
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon
} from '@mui/icons-material';
import DisclaimerBanner from './components/DisclaimerBanner';
import ImageVideoCreator from './components/ImageVideoCreator';
import VibecodeAppDeveloper from './components/VibecodeAppDeveloper';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [disclaimerAccepted, setDisclaimerAccepted] = useState(() => {
    const saved = localStorage.getItem('disclaimerAccepted');
    return saved ? JSON.parse(saved) : false;
  });

  const [activeTab, setActiveTab] = useState(0);
  const [aboutDialogOpen, setAboutDialogOpen] = useState(false);

  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('disclaimerAccepted', JSON.stringify(disclaimerAccepted));
  }, [disclaimerAccepted]);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#2196f3',
        light: '#64b5f6',
        dark: '#1976d2',
      },
      secondary: {
        main: '#4caf50',
        light: '#81c784',
        dark: '#388e3c',
      },
      background: {
        default: darkMode ? '#121212' : '#f5f5f5',
        paper: darkMode ? '#1e1e1e' : '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h4: {
        fontWeight: 700,
      },
      h5: {
        fontWeight: 600,
      },
      h6: {
        fontWeight: 500,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: darkMode
              ? '0 4px 6px rgba(0, 0, 0, 0.3)'
              : '0 4px 6px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
  });

  const handleDisclaimerAccept = () => {
    setDisclaimerAccepted(true);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Disclaimer Banner */}
        {!disclaimerAccepted && (
          <DisclaimerBanner onAccept={handleDisclaimerAccept} />
        )}

        {/* App Bar */}
        <AppBar position="sticky" elevation={2}>
          <Toolbar>
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, fontWeight: 700 }}
            >
              🎨 VibeForge AI
            </Typography>
            <Button
              color="inherit"
              onClick={() => setAboutDialogOpen(true)}
              sx={{ mr: 1 }}
            >
              About
            </Button>
            <IconButton color="inherit" onClick={toggleDarkMode}>
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flex: 1 }}>
          {disclaimerAccepted ? (
            <>
              {/* Module Tabs */}
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs
                  value={activeTab}
                  onChange={handleTabChange}
                  centered
                  variant="fullWidth"
                  sx={{
                    '& .MuiTab-root': {
                      fontSize: '1rem',
                      fontWeight: 600,
                      py: 2,
                    },
                  }}
                >
                  <Tab label="🎬 AI Image/Video Creation" />
                  <Tab label="⚡ Vibecode App Developer" />
                </Tabs>
              </Box>

              {/* Tab Panels */}
              <Box role="tabpanel" hidden={activeTab !== 0}>
                {activeTab === 0 && <ImageVideoCreator />}
              </Box>

              <Box role="tabpanel" hidden={activeTab !== 1}>
                {activeTab === 1 && <VibecodeAppDeveloper />}
              </Box>
            </>
          ) : (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '60vh',
              }}
            >
              <Typography variant="h5" color="text.secondary">
                Please accept the disclaimer to continue
              </Typography>
            </Box>
          )}
        </Container>

        {/* Footer */}
        <Box
          component="footer"
          sx={{
            py: 3,
            px: 2,
            mt: 'auto',
            backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#f5f5f5',
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Container maxWidth="xl">
            <Typography variant="body2" color="text.secondary" align="center">
              © 2024 VibeForge AI - AI Vibecoding & Content Creator Platform
            </Typography>
            <Typography variant="caption" color="text.secondary" align="center" display="block">
              For creative/educational use only • Not for commercial use without verification
            </Typography>
          </Container>
        </Box>

        {/* About Dialog */}
        <Dialog
          open={aboutDialogOpen}
          onClose={() => setAboutDialogOpen(false)}
          maxWidth="md"
        >
          <DialogTitle>About VibeForge AI</DialogTitle>
          <DialogContent>
            <Typography paragraph>
              <strong>VibeForge AI</strong> is a fun, educational, and AI-powered development tool
              for users aged 16-50 who want to create and develop AI-generated content without
              technical expertise.
            </Typography>
            <Typography paragraph>
              <strong>Features:</strong>
            </Typography>
            <Typography component="div">
              <ul>
                <li>🎨 AI Image Generation - Create custom AI art with various styles</li>
                <li>🎬 AI Video Creation - Generate professional movie trailers and videos</li>
                <li>⚡ Vibecode App Developer - Build apps without coding experience</li>
                <li>🌙 Dark/Light Mode - Choose your preferred theme</li>
                <li>💾 Export & Share - Download and share your creations</li>
              </ul>
            </Typography>
            <Typography paragraph sx={{ mt: 2, fontWeight: 600 }}>
              Target Audience:
            </Typography>
            <Typography>
              Creators, gamers, and non-tech enthusiasts seeking seamless generation, hosting, and
              sharing flows in a freedom-first ecosystem.
            </Typography>
            <Typography paragraph sx={{ mt: 2, color: 'error.main' }}>
              ⚠️ Disclaimer: For creative/educational use only; not for commercial use without
              verification.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAboutDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}

export default App;
