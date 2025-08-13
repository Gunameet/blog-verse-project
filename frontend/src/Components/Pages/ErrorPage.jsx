import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { motion } from 'framer-motion';

function ErrorPage() {
  const navigate = useNavigate();

  // Animation variants
  const containerVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2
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
    <Box
      component={motion.div}
      variants={containerVariants}
      initial="initial"
      animate="animate"
      sx={{
        bgcolor: 'background.default',
        color: 'text.primary',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: (theme) => theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #1a237e 0%, #000000 100%)'
          : 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Background Animation Circles */}
      <Box
        component={motion.div}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 15,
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
        maxWidth="md"
        component={motion.div}
        sx={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          px: 3,
        }}
      >
        {/* Error Icon */}
        <motion.div
          variants={itemVariants}
          whileHover={{ 
            scale: 1.1,
            rotate: [0, -10, 10, -10, 0],
            transition: { duration: 0.5 }
          }}
        >
          <ErrorOutlineIcon 
            sx={{ 
              fontSize: { xs: '100px', sm: '120px', md: '150px' },
              color: 'primary.main',
              filter: 'drop-shadow(0 0 20px rgba(144,202,249,0.5))',
              mb: 3,
            }}
          />
        </motion.div>

        {/* Error Code */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '6rem', sm: '8rem', md: '10rem' },
              fontWeight: 900,
              background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 20px rgba(144,202,249,0.3)',
              letterSpacing: '-0.05em',
              mb: 2,
            }}
          >
            404
          </Typography>
        </motion.div>

        {/* Error Message */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h4"
            sx={{
              mb: 3,
              fontWeight: 600,
              color: 'text.primary',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)',
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
            }}
          >
            Oops! Page Not Found
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              color: 'text.secondary',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', sm: '1.1rem' },
              lineHeight: 1.6,
            }}
          >
            The page you're looking for seems to have wandered off into the digital wilderness. 
            Don't worry, let's get you back on track!
          </Typography>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          variants={itemVariants}
          sx={{
            display: 'flex',
            gap: 2,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            component={motion.button}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            sx={{
              px: { xs: 3, sm: 4 },
              py: 1.5,
              borderRadius: '50px',
              fontSize: { xs: '0.9rem', sm: '1rem' },
              fontWeight: 600,
              background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
              boxShadow: '0 3px 15px rgba(144,202,249,0.4)',
              textTransform: 'none',
              '&:hover': {
                background: 'linear-gradient(45deg, #64b5f6 30%, #90caf9 90%)',
              }
            }}
          >
            Return Home
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            component={motion.button}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            sx={{
              px: { xs: 3, sm: 4 },
              py: 1.5,
              borderRadius: '50px',
              fontSize: { xs: '0.9rem', sm: '1rem' },
              fontWeight: 600,
              borderWidth: 2,
              borderColor: 'primary.main',
              color: 'text.primary',
              textTransform: 'none',
              '&:hover': {
                borderWidth: 2,
                background: 'rgba(144,202,249,0.1)',
              }
            }}
          >
            Go Back
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
}

export default ErrorPage;
