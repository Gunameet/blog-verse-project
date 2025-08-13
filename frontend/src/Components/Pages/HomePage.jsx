import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Chip,
  IconButton,
  Avatar,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CodeIcon from "@mui/icons-material/Code";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { motion } from 'framer-motion';
import { FaPencilAlt, FaLightbulb, FaUsers } from "react-icons/fa";


// Styled Components
const StyledCard = styled(Card)(({ theme }) => ({
  height: "450px",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: theme.shadows[8],
  },
}));

const GradientBox = styled(Box)(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(45deg, #1a237e 0%, #0d47a1 100%)"
      : "linear-gradient(45deg, #42a5f5 0%, #1976d2 100%)",
  borderRadius: theme.spacing(4),
  padding: theme.spacing(6),
  color: "#fff",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "radial-gradient(circle at top right, rgba(255,255,255,0.1) 0%, transparent 60%)",
  },
}));

const CarouselContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  width: "100%",
}));

const CarouselContent = styled(Box)(({ theme }) => ({
  display: "flex",
  transition: "transform 0.5s ease",
}));

const CarouselItem = styled(Box)(({ theme }) => ({
  flex: "0 0 auto",
  width: "calc(100% / 3)", // Default to 3 items per row
}));

const GradientText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #64b5f6 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  textFillColor: "transparent",
}));

const FeatureCard = styled(motion.div)(({ theme }) => ({
  background: theme.palette.mode === 'dark' 
    ? 'linear-gradient(145deg, rgba(26,32,39,0.9), rgba(28,35,43,0.9))'
    : 'linear-gradient(145deg, #ffffff, #f5f5f5)',
  borderRadius: '20px',
  padding: theme.spacing(4),
  height: '100%',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${theme.palette.mode === 'dark' 
    ? 'rgba(255,255,255,0.1)' 
    : 'rgba(0,0,0,0.1)'}`,
  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
}));

const HeroImage = styled('img')({
  width: '100%',
  maxWidth: '600px',
  height: 'auto',
  filter: 'drop-shadow(0 0 20px rgba(144,202,249,0.2))',
  transform: 'perspective(1000px) rotateY(-5deg)',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'perspective(1000px) rotateY(0deg)',
  },
});

function HomePage() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const blogsPerPage = 3;

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3001/blog/getBlog");
      setData(res.data.Data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalPages = Math.ceil(data.length / blogsPerPage);

  const getCurrentBlogs = () => {
    const start = currentPage * blogsPerPage;
    const end = start + blogsPerPage;
    return data.slice(start, end);
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const features = [
    {
      icon: <FaPencilAlt size={40} />,
      title: "Express Yourself",
      description: "Share your thoughts and stories with our vibrant community",
      color: "#90caf9"
    },
    {
      icon: <FaLightbulb size={40} />,
      title: "Discover Ideas",
      description: "Explore diverse perspectives and unique insights",
      color: "#64b5f6"
    },
    {
      icon: <FaUsers size={40} />,
      title: "Connect & Grow",
      description: "Engage with like-minded writers and readers",
      color: "#42a5f5"
    }
  ];

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <Box
      component={motion.div}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      sx={{
        minHeight: "calc(100vh - 64px)",
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #0A1929 0%, #1A2027 100%)'
          : 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated Background Elements */}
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
          top: '-300px',
          right: '-300px',
        }}
      />

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div variants={itemVariants}>
              <GradientText
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
              >
                Welcome to BlogVerse
              </GradientText>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ mb: 4, lineHeight: 1.6 }}
              >
                Your space to create, share, and discover amazing stories from around the world.
              </Typography>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/signup")}
                sx={{
                  py: 2,
                  px: 4,
                  borderRadius: '50px',
                  background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #64b5f6 30%, #90caf9 90%)',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                  },
                }}
              >
                Get Started
              </Button>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '10%',
                    left: '10%',
                    width: '80%',
                    height: '80%',
                    background: 'radial-gradient(circle, rgba(144,202,249,0.2) 0%, rgba(144,202,249,0) 70%)',
                    filter: 'blur(40px)',
                    zIndex: -1,
                  }
                }}
              >
                <HeroImage
                  src="https://plus.unsplash.com/premium_photo-1698117061518-19b88d9915cd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="BlogVerse Hero"
                  loading="eager"
                  sx={{
                    width: '500px',
                    height: '350px', 
                    borderRadius: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'perspective(1000px) rotateX(5deg) scale(1.05)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                      filter: 'brightness(1.1)'
                    }
                  }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        {/* Features Section */}
        <Box sx={{ mt: { xs: 8, md: 12 } }}>
          <motion.div variants={itemVariants}>
            <Typography
              variant="h3"
              align="center"
              sx={{
                mb: 8,
                fontWeight: 700,
                background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Why Choose BlogVerse?
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <FeatureCard>
                    <Box
                      sx={{
                        color: feature.color,
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography
                      variant="h5"
                      align="center"
                      gutterBottom
                      sx={{ fontWeight: 600 }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      align="center"
                      color="text.secondary"
                    >
                      {feature.description}
                    </Typography>
                  </FeatureCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* Trending Posts Section */}
      {/* Trending Posts Section */}
      {data.length > 0 && (
        <Box
          sx={{
            py: 8,
            bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.50",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <Container maxWidth="lg">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                variant="h3"
                gutterBottom
                fontWeight="bold"
                sx={{ 
                  mb: 6,
                  background: theme.palette.mode === "dark"
                    ? "linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)"
                    : "linear-gradient(45deg, #1976d2 30%, #2196f3 90%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Trending Posts
              </Typography>
            </motion.div>

            <Grid container spacing={4}>
              {data.slice(0, 4).map((post, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    viewport={{ once: true }}
                  >
                    <StyledCard>
                      <CardMedia
                        component="img"
                        height="200"
                        image={`http://localhost:3001/public/images/${post.image}`}
                        alt={post.title}
                      />
                      <CardContent
                        sx={{
                          p: 3,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          height: "auto",
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{ mb: 2 }}
                        >
                          <Chip
                            label={post.catID.blogCategory}
                            color="primary"
                            size="small"
                          />
                        </Stack>
                        <Typography
                          variant="h6"
                          sx={{
                            mb: 2,
                            height: "auto",
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            fontWeight: "bold",
                            pb: { md: 0 , xs:2},
                            fontSize : {md: "16px", sm: "20px", xs: "24px"}
                          }}
                        >
                          {post.title}
                        </Typography>
                        <Stack
                          direction="row"
                          spacing={2}
                          alignItems="center"
                          sx={{ mt: "auto" }}
                        >
                          <Avatar
                            sx={{
                              width: 45,
                              height: 45,
                              fontSize: "1.2rem",
                              bgcolor: "primary.main",
                              transition: "transform 0.3s ease",
                              "&:hover": {
                                transform: "scale(1.1)",
                              },
                            }}
                          >
                            {getInitials(post.author_Name)}
                          </Avatar>
                          <Typography variant="body2" color="text.secondary">
                            {post.author_Name}
                          </Typography>
                        </Stack>
                      </CardContent>
                    </StyledCard>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}

      {/* CTA Section */}
      <Container sx={{ py: 8, width: "100%" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GradientBox>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                  Ready to Share Your Story?
                </Typography>
                <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                  Join our community and start sharing your knowledge today
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate("/signup")}
                  sx={{
                    bgcolor: "white",
                    color: "#1976D2",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.9)",
                      transform: "translateX(8px)",
                    },
                  }}
                >
                  Get Started
                </Button>
              </Grid>
            </Grid>
          </GradientBox>
        </motion.div>
      </Container>
    </Box>
  );
}

export default HomePage;
