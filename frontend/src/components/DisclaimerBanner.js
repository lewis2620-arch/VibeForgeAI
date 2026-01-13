import React from 'react';
import { Box, Typography, Button, Paper, Container } from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';

function DisclaimerBanner({ onAccept }) {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={24}
          sx={{
            p: 4,
            textAlign: 'center',
            borderRadius: 3,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
            }}
          >
            <WarningIcon sx={{ fontSize: 48, color: 'warning.main', mr: 2 }} />
            <Typography variant="h4" component="h1" fontWeight="bold">
              Important Disclaimer
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
            AI Vibecoding & Content Creator Platform
          </Typography>

          <Box
            sx={{
              textAlign: 'left',
              backgroundColor: 'background.default',
              p: 3,
              borderRadius: 2,
              mb: 3,
            }}
          >
            <Typography variant="body1" paragraph>
              <strong>⚠️ Creative & Educational Use Only</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              This platform is designed for creative exploration and educational purposes. All
              AI-generated content (images, videos, and code) is provided for:
            </Typography>
            <Typography component="div" variant="body2">
              <ul>
                <li>Personal creative projects and learning</li>
                <li>Educational research and experimentation</li>
                <li>Prototyping and proof-of-concept development</li>
                <li>Non-commercial artistic expression</li>
              </ul>
            </Typography>
            <Typography variant="body2" paragraph sx={{ mt: 2 }}>
              <strong>🚫 Not for Commercial Use Without Verification</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              Commercial use of AI-generated content requires proper licensing, rights verification,
              and compliance with applicable laws. Users must:
            </Typography>
            <Typography component="div" variant="body2">
              <ul>
                <li>Review all AI-generated code before production deployment</li>
                <li>Verify ownership and licensing rights for commercial projects</li>
                <li>Test and validate all content for quality and safety</li>
                <li>Comply with platform terms of service and AI model usage policies</li>
              </ul>
            </Typography>
            <Typography variant="body2" paragraph sx={{ mt: 2, fontWeight: 600 }}>
              By using this platform, you acknowledge that:
            </Typography>
            <Typography variant="body2">
              • Content is AI-generated and may require human review
              <br />
              • You are responsible for how you use generated content
              <br />
              • Commercial use requires additional verification and licensing
              <br />• The platform is provided "as-is" for creative/educational purposes
            </Typography>
          </Box>

          <Button
            variant="contained"
            size="large"
            onClick={onAccept}
            sx={{
              px: 6,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 'bold',
            }}
          >
            I Agree & Understand
          </Button>

          <Typography variant="caption" display="block" sx={{ mt: 2, color: 'text.secondary' }}>
            Clicking "I Agree" confirms you understand and accept these terms
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default DisclaimerBanner;
