import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  Chip,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Code as CodeIcon,
  Download as DownloadIcon,
  ContentCopy as CopyIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckIcon,
  Launch as LaunchIcon,
  GitHub as GitHubIcon,
} from '@mui/icons-material';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const steps = ['Define App Idea', 'Configure Settings', 'Generate & Export'];

function VibecodeAppDeveloper() {
  const [activeStep, setActiveStep] = useState(0);
  const [prompt, setPrompt] = useState('');
  const [goal, setGoal] = useState('workflow automation');
  const [appType, setAppType] = useState('web app');
  const [language, setLanguage] = useState('python');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const samplePrompts = [
    'Build an app to replace manual workflow with AI automation',
    'Create a content editor with AI suggestions',
    'Design a task management app with priority sorting',
    'Build a no-code form builder with database integration',
    'Create a file processing automation tool',
  ];

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter an app idea');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/vibecode_app`, {
        prompt: prompt.trim(),
        goal,
        app_type: appType,
        language,
      });

      setResult(response.data);
      handleNext();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to generate app. Please try again.');
      console.error('Generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(result.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadCode = () => {
    const extension = language === 'python' ? 'py' : 'js';
    const blob = new Blob([result.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${result.app_metadata.app_name}.${extension}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportToGitHub = () => {
    alert(
      'GitHub export simulation - In a production app, this would create a new repository and push the code.'
    );
  };

  const handleReset = () => {
    setActiveStep(0);
    setResult(null);
    setError(null);
  };

  return (
    <Box>
      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step 0: Define App Idea */}
      {activeStep === 0 && (
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              What app do you want to build?
            </Typography>

            {/* Prompt Input */}
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Describe your app idea"
              placeholder="e.g., Build an app that automatically organizes files using AI"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              sx={{ mb: 3 }}
            />

            {/* Sample Prompts */}
            <Typography variant="subtitle2" gutterBottom>
              Sample App Ideas
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              {samplePrompts.map((sample, index) => (
                <Chip
                  key={index}
                  label={sample}
                  onClick={() => setPrompt(sample)}
                  clickable
                  variant="outlined"
                />
              ))}
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Button
              variant="contained"
              size="large"
              onClick={handleNext}
              disabled={!prompt.trim()}
              fullWidth
            >
              Next: Configure Settings
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Configure Settings */}
      {activeStep === 1 && (
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Configure Your App
            </Typography>

            <Grid container spacing={3}>
              {/* Goal Selection */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Primary Goal</InputLabel>
                  <Select value={goal} onChange={(e) => setGoal(e.target.value)}>
                    <MenuItem value="workflow automation">Workflow Automation</MenuItem>
                    <MenuItem value="content creation">Content Creation</MenuItem>
                    <MenuItem value="data processing">Data Processing</MenuItem>
                    <MenuItem value="ui/ux tool">UI/UX Tool</MenuItem>
                    <MenuItem value="business tool">Business Tool</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* App Type Selection */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>App Type</InputLabel>
                  <Select value={appType} onChange={(e) => setAppType(e.target.value)}>
                    <MenuItem value="web app">Web App</MenuItem>
                    <MenuItem value="desktop app">Desktop App</MenuItem>
                    <MenuItem value="cli tool">CLI Tool</MenuItem>
                    <MenuItem value="api service">API Service</MenuItem>
                    <MenuItem value="mobile app">Mobile App</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Language Selection */}
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Programming Language</InputLabel>
                  <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <MenuItem value="python">Python</MenuItem>
                    <MenuItem value="javascript">JavaScript</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
              <Button onClick={handleBack} fullWidth variant="outlined">
                Back
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handleGenerate}
                disabled={loading}
                fullWidth
                startIcon={loading ? <CircularProgress size={20} /> : <CodeIcon />}
              >
                {loading ? 'Generating...' : 'Generate App'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Results */}
      {activeStep === 2 && result && (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" fontWeight="bold">
              Your Vibecode App is Ready!
            </Typography>
            <Button variant="outlined" onClick={handleReset}>
              Create New App
            </Button>
          </Box>

          {/* App Metadata */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    App Name
                  </Typography>
                  <Typography variant="h6">{result.app_metadata.app_name}</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Language
                  </Typography>
                  <Chip label={result.language.toUpperCase()} color="primary" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    App Type
                  </Typography>
                  <Typography variant="body1">{result.app_metadata.app_type}</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Goal
                  </Typography>
                  <Typography variant="body1">{result.app_metadata.goal}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Features */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Features Included
              </Typography>
              <Grid container spacing={1}>
                {result.features.map((feature, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckIcon color="success" fontSize="small" />
                      <Typography variant="body2">{feature}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* Code Display */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography variant="h6" fontWeight="bold">
                  Generated Code
                </Typography>
                <Box>
                  <Tooltip title={copiedCode ? 'Copied!' : 'Copy to clipboard'}>
                    <IconButton onClick={handleCopyCode} color={copiedCode ? 'success' : 'default'}>
                      <CopyIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Download code">
                    <IconButton onClick={handleDownloadCode}>
                      <DownloadIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
              <Paper
                sx={{
                  p: 2,
                  backgroundColor: 'background.default',
                  maxHeight: 400,
                  overflow: 'auto',
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                }}
              >
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
                  {result.code}
                </pre>
              </Paper>
            </CardContent>
          </Card>

          {/* Deployment Info */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Deployment Options
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <LaunchIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Quick Deploy
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Deploy to cloud in one click
                    </Typography>
                    <Typography variant="caption" color="primary" display="block">
                      {result.deployment.url}
                    </Typography>
                    <Button variant="outlined" size="small" sx={{ mt: 1 }} fullWidth>
                      Deploy Now
                    </Button>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <GitHubIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Export to GitHub
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Create repository & push code
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{ mt: 2 }}
                      onClick={handleExportToGitHub}
                      fullWidth
                    >
                      Export to GitHub
                    </Button>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <DownloadIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Download Package
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Get complete app bundle
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{ mt: 2 }}
                      onClick={handleDownloadCode}
                      fullWidth
                    >
                      Download
                    </Button>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Documentation Accordion */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6" fontWeight="bold">
                How to Use This Code
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography paragraph>
                <strong>Step 1: Save the code</strong>
              </Typography>
              <Typography paragraph>
                Copy the generated code and save it to a file named{' '}
                <code>{result.app_metadata.app_name}.{language === 'python' ? 'py' : 'js'}</code>
              </Typography>
              <Typography paragraph>
                <strong>Step 2: Install dependencies</strong>
              </Typography>
              {language === 'python' ? (
                <Typography paragraph>
                  For Python, you may need to install additional libraries using pip.
                </Typography>
              ) : (
                <Typography paragraph>
                  For JavaScript, you may need to install Node.js and npm packages.
                </Typography>
              )}
              <Typography paragraph>
                <strong>Step 3: Run the app</strong>
              </Typography>
              <Typography paragraph>
                Execute the code using {language === 'python' ? 'python' : 'node'} command and follow any
                on-screen instructions.
              </Typography>
              <Alert severity="warning" sx={{ mt: 2 }}>
                <strong>Important:</strong> Review and test all generated code before using in production.
                This code is provided for educational purposes.
              </Alert>
            </AccordionDetails>
          </Accordion>
        </Box>
      )}
    </Box>
  );
}

export default VibecodeAppDeveloper;
