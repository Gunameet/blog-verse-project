import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Stack,
  Divider,
} from '@mui/material';
import { FaGoogle, FaGithub } from 'react-icons/fa';
import { BiShow, BiHide } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axios from 'axios';
import { motion } from 'framer-motion';

function SignUpPage() {
  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: 'dark',
          primary: {
            main: '#90caf9',
          },
          secondary: {
            main: '#f48fb1',
          },
          background: {
            default: '#0A1929',
            paper: '#1A2027',
          },
          text: {
            primary: '#fff',
            secondary: 'rgba(255, 255, 255, 0.7)',
          },
        },
      }),
    []
  );

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [value, setValue] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  });

  // Handle Input Change
  const handleInputs = (e) => {
    const { name, value } = e.target;
    setValue((prevState) => ({ ...prevState, [name]: value }));
    setErrors((prevState) => ({ ...prevState, [name]: '' })); 
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!value.name) newErrors.name = 'Name is required.';
    if (!value.email) newErrors.email = 'Email is required.';
    if (!value.password) newErrors.password = 'Password is required.';

    setErrors(newErrors); 
    
    if (newErrors.name || newErrors.email || newErrors.password) {
      return;
    }

    try {
      const res = await axios.post('http://localhost:3001/users/createUser', value);
      navigate('/login');
      console.log(res);
    } catch (err) {
      const errorMsg = err.response?.data?.Message;

      // Map backend errors to specific fields
      if (errorMsg === 'User Already Exists') {
        setErrors((prevState) => ({ ...prevState, email: 'User already exists.' }));
      } else if (errorMsg === 'Password must be at least 8 characters long') {
        setErrors((prevState) => ({ ...prevState, password: 'Password must be at least 8 characters long.' }));
      } else if (errorMsg === 'Invalid Email') {
        setErrors((prevState) => ({ ...prevState, email: 'Invalid email address.' }));
      }
    }
  };

  // Animation variants
  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        component={motion.div}
        variants={containerVariants}
        initial="initial"
        animate="animate"
        sx={{
          minHeight: '100vh',
          height: '100vh',
          overflow: 'hidden',
          bgcolor: 'background.default',
          color: 'text.primary',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1a237e 0%, #000000 100%)',
          position: 'relative',
        }}
      >
        {/* Background Animation */}
        <Box
          component={motion.div}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          sx={{
            position: 'absolute',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(144,202,249,0.1) 0%, rgba(144,202,249,0) 70%)',
            filter: 'blur(20px)',
          }}
        />

        <Container 
          maxWidth="sm"
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 3,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <motion.div variants={itemVariants}>
            <Box sx={{ mb: 1, textAlign: 'center' }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 'bold',
                  background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '2rem', sm: '2.5rem' },
                  mb: 2,
                  mt: -5,
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
                }}
              >
                Join BlogVerse
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Start your journey of creative writing today
              </Typography>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: 3,
                bgcolor: 'background.paper',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              }}
            >
              <Stack spacing={3}>
                <motion.div variants={itemVariants}>
                  <TextField
                    name="name"
                    label="Full Name"
                    variant="outlined"
                    fullWidth
                    value={value.name}
                    onChange={handleInputs}
                    error={!!errors.name}
                    helperText={errors.name}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                        },
                      },
                    }}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <TextField
                    name="email"
                    label="Email Address"
                    variant="outlined"
                    fullWidth
                    value={value.email}
                    onChange={handleInputs}
                    error={!!errors.email}
                    helperText={errors.email}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                        },
                      },
                    }}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <TextField
                    name="password"
                    label="Password"
                    variant="outlined"
                    fullWidth
                    type={showPassword ? 'text' : 'password'}
                    value={value.password}
                    onChange={handleInputs}
                    error={!!errors.password}
                    helperText={errors.password}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            color="inherit"
                          >
                            {showPassword ? <BiHide /> : <BiShow />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                        },
                      },
                    }}
                  />
                </motion.div>

                <motion.div 
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleSubmit}
                    sx={{
                      width: '100%',
                      borderRadius: 2,
                      py: 1.5,
                      background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
                      textTransform: 'none',
                      fontSize: '1.1rem',
                      fontWeight: 500,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #64b5f6 30%, #90caf9 90%)',
                        boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                      },
                    }}
                  >
                    Create Account
                  </Button>
                </motion.div>

                <Divider sx={{ my: 2 }}>or continue with</Divider>

                <Stack direction="row" spacing={2}>
                  {['Google', 'GitHub'].map((provider) => (
                    <motion.div
                      key={provider}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ flex: 1 }}
                    >
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={provider === 'Google' ? <FaGoogle /> : <FaGithub />}
                        sx={{
                          py: 1.5,
                          borderRadius: 2,
                          textTransform: 'none',
                          borderWidth: 2,
                          '&:hover': {
                            borderWidth: 2,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                          },
                        }}
                      >
                        {provider}
                      </Button>
                    </motion.div>
                  ))}
                </Stack>

                <motion.div variants={itemVariants}>
                  <Typography align="center" color="text.secondary">
                    Already have an account?{' '}
                    <Button
                      variant="text"
                      onClick={() => navigate('/login')}
                      sx={{
                        textTransform: 'none',
                        fontWeight: 500,
                        '&:hover': {
                          background: 'transparent',
                          color: 'primary.main',
                        },
                      }}
                    >
                      Login
                    </Button>
                  </Typography>
                </motion.div>
              </Stack>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default SignUpPage;
