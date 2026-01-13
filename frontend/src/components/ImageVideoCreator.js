import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  TextField,
  Button,
  Grid,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  PlayArrow as PlayIcon,
  Image as ImageIcon,
  VideoLibrary as VideoIcon,
} from '@mui/icons-material';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const steps = ['Enter Prompt', 'Customize Settings', 'Generate & View'];

function ImageVideoCreator() {
  const [activeStep, setActiveStep] = useState(0);
  const [contentType, setContentType] = useState('image');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('cinematic');
  const [mood, setMood] = useState('energetic');
  const [length, setLength] = useState(30);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  const samplePrompts = {
    image: [
      'Generate a sci-fi cityscape with neon lights',
      'Create a fantasy landscape with mystical creatures',
      'Modern minimalist product photography',
      'Abstract art with vibrant color gradients',
    ],
    video: [
      'Generate an epic sci-fi trailer with space battles',
      'Create an action movie trailer with explosions',
      'Mystery thriller trailer with suspenseful atmosphere',
      'Documentary style short film about nature',
    ],
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/generate_image_video`, {
        prompt: prompt.trim(),
        style,
        mood,
        length,
        content_type: contentType,
      });

      setResults(response.data.results);
      handleNext();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to generate content. Please try again.');
      console.error('Generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (url, id) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `vibeforge-${contentType}-${id}.jpg`;
    link.click();
  };

  const handleShare = async (result) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out my AI-generated content!',
          text: result.description,
          url: result.url,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(result.url);
      alert('Link copied to clipboard!');
    }
  };

  const handleReset = () => {
    setActiveStep(0);
    setResults([]);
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

      {/* Step 0: Enter Prompt */}
      {activeStep === 0 && (
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              What do you want to create?
            </Typography>

            {/* Content Type Toggle */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Content Type
              </Typography>
              <ToggleButtonGroup
                value={contentType}
                exclusive
                onChange={(e, value) => value && setContentType(value)}
                fullWidth
              >
                <ToggleButton value="image">
                  <ImageIcon sx={{ mr: 1 }} />
                  Image
                </ToggleButton>
                <ToggleButton value="video">
                  <VideoIcon sx={{ mr: 1 }} />
                  Video
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Prompt Input */}
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Describe what you want to create"
              placeholder={
                contentType === 'image'
                  ? 'e.g., A futuristic city with flying cars and neon signs'
                  : 'e.g., An epic movie trailer with dramatic music and action scenes'
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              sx={{ mb: 3 }}
            />

            {/* Sample Prompts */}
            <Typography variant="subtitle2" gutterBottom>
              Sample Prompts
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              {samplePrompts[contentType].map((sample, index) => (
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
              Next: Customize Settings
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Customize Settings */}
      {activeStep === 1 && (
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Customize Your {contentType === 'image' ? 'Image' : 'Video'}
            </Typography>

            <Grid container spacing={3}>
              {/* Style Selection */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Style</InputLabel>
                  <Select value={style} onChange={(e) => setStyle(e.target.value)}>
                    <MenuItem value="cinematic">Cinematic</MenuItem>
                    <MenuItem value="artistic">Artistic</MenuItem>
                    <MenuItem value="realistic">Realistic</MenuItem>
                    <MenuItem value="abstract">Abstract</MenuItem>
                    <MenuItem value="minimalist">Minimalist</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Mood Selection */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Mood</InputLabel>
                  <Select value={mood} onChange={(e) => setMood(e.target.value)}>
                    <MenuItem value="energetic">Energetic</MenuItem>
                    <MenuItem value="cozy">Cozy</MenuItem>
                    <MenuItem value="dramatic">Dramatic</MenuItem>
                    <MenuItem value="peaceful">Peaceful</MenuItem>
                    <MenuItem value="mysterious">Mysterious</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Length Slider (for videos) */}
              {contentType === 'video' && (
                <Grid item xs={12}>
                  <Typography gutterBottom>Video Length: {length} seconds</Typography>
                  <Slider
                    value={length}
                    onChange={(e, value) => setLength(value)}
                    min={15}
                    max={120}
                    step={15}
                    marks
                    valueLabelDisplay="auto"
                  />
                </Grid>
              )}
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
                startIcon={loading ? <CircularProgress size={20} /> : <UploadIcon />}
              >
                {loading ? 'Generating...' : 'Generate'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Results */}
      {activeStep === 2 && (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" fontWeight="bold">
              Your Generated {contentType === 'image' ? 'Images' : 'Videos'}
            </Typography>
            <Button variant="outlined" onClick={handleReset}>
              Create New
            </Button>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            {results.length} {contentType === 'image' ? 'images' : 'videos'} generated from your prompt: "{prompt}"
          </Alert>

          <Grid container spacing={3}>
            {results.map((result, index) => (
              <Grid item xs={12} sm={6} md={4} key={result.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'scale(1.02)',
                    },
                  }}
                >
                  <CardMedia
                    component={contentType === 'image' ? 'img' : 'div'}
                    height="240"
                    image={contentType === 'image' ? result.url : result.thumbnail}
                    alt={result.description}
                    sx={{ position: 'relative' }}
                  />
                  {contentType === 'video' && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                      }}
                    >
                      <IconButton
                        sx={{
                          backgroundColor: 'primary.main',
                          '&:hover': { backgroundColor: 'primary.dark' },
                          color: 'white',
                        }}
                        onClick={() => window.open(result.url, '_blank')}
                      >
                        <PlayIcon />
                      </IconButton>
                    </Box>
                  )}
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      {result.description}
                    </Typography>
                    <Chip label={result.style} size="small" color="primary" sx={{ mr: 1 }} />
                    {contentType === 'video' && (
                      <Chip label={result.duration} size="small" color="secondary" />
                    )}
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      startIcon={<DownloadIcon />}
                      onClick={() => handleDownload(result.url, result.id)}
                    >
                      Download
                    </Button>
                    <Button
                      size="small"
                      startIcon={<ShareIcon />}
                      onClick={() => handleShare(result)}
                    >
                      Share
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default ImageVideoCreator;
