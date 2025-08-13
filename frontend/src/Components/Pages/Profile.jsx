import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  Avatar,
  Stack,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import {
  ThumbUp,
  Bookmark,
  Comment,
  ArrowBack,
  Close,
} from "@mui/icons-material";
import { MdOutlinePostAdd } from "react-icons/md";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';

function Profile() {
  const [activeTab, setActiveTab] = useState(0);
  const [user, setUser] = useState(null);
  const [likedBlogs, setLikedBlogs] = useState([]);
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState([]);
  const [commentedBlogs, setCommentedBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [openBlogDialog, setOpenBlogDialog] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    },
    exit: { opacity: 0 }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const cardHover = {
    rest: { scale: 1, y: 0 },
    hover: { 
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.3,
        type: "spring",
        stiffness: 400
      }
    }
  };

  // Fetch user data
  const getUser = async () => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const response = await axios.get(
          `http://localhost:3001/users/getUserById/${decoded.id}`
        );
        setUser(response.data.Data);
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    }
  };

  // Fetch liked blogs
  const getLikedBlogs = async () => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const response = await axios.get(
          `http://localhost:3001/like/getUserLikes/${decoded.id}`
        );
        setLikedBlogs(response.data.data || []);
      } catch (error) {
        console.log("Error fetching likes:", error);
      }
    }
  };

  // Fetch bookmarked blogs
  const getBookmarkedBlogs = async () => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const response = await axios.get(
          `http://localhost:3001/bookmark/getUserBookmark/${decoded.id}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );
        setBookmarkedBlogs(response.data.data || []);
      } catch (error) {
        console.log("Error fetching bookmarks:", error);
      }
    }
  };

  // Fetch commented blogs
  const getCommentedBlogs = async () => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const response = await axios.get(
          `http://localhost:3001/comment/getCommentByUserName/${decoded.name}`
        );
        setCommentedBlogs(response.data.Data || []);
      } catch (error) {
        console.log("Error fetching comments:", error);
      }
    }
  };
  useEffect(() => {
    getUser();
    getLikedBlogs();
    getBookmarkedBlogs();
    getCommentedBlogs();
  }, [token]);

  const handleReadMore = async (blogId) => {
    try {
      const response = await axios.get(
        `http://localhost:3001/blog/getBlog/${blogId}`
      );
      setSelectedBlog(response.data.Data);
      setOpenBlogDialog(true);
    } catch (error) {
      console.log("Error fetching blog:", error);
    }
  };

  const handleCloseBlog = () => {
    setOpenBlogDialog(false);
    setSelectedBlog(null);
  };

  return (
    <>
      <Box
        component={motion.div}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        sx={{
          display: "flex",
          bgcolor: "#0A1929",
          color: "#fff",
          minHeight: "100vh",
          transition: "background-color 0.3s, color 0.3s",
          background: "linear-gradient(135deg, #0A1929 0%, #1A2027 100%)",
          position: "relative",
          overflow: "hidden",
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
            width: '800px',
            height: '800px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(144,202,249,0.1) 0%, rgba(144,202,249,0) 70%)',
            filter: 'blur(20px)',
            top: '-400px',
            right: '-400px',
            zIndex: 0,
          }}
        />

        <Container maxWidth="lg" sx={{ py: 4, position: "relative", zIndex: 1 }}>
          {/* Navigation Buttons */}
          <motion.div variants={itemVariants}>
            <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
              {[
                {
                  icon: <ArrowBack />,
                  text: "Back to Blogs",
                  onClick: () => navigate("/blogs")
                },
                {
                  icon: <MdOutlinePostAdd size={22} />,
                  text: "Create New Blog",
                  onClick: () => navigate("/post-blog")
                }
              ].map((button, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="contained"
                    startIcon={button.icon}
                    onClick={button.onClick}
                    sx={{
                      background: "linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)",
                      color: "#fff",
                      textTransform: "none",
                      fontSize: "1rem",
                      fontWeight: 500,
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                      "&:hover": {
                        background: "linear-gradient(45deg, #64b5f6 30%, #90caf9 90%)",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    {button.text}
                  </Button>
                </motion.div>
              ))}
            </Box>
          </motion.div>

          {/* Profile Header */}
          <motion.div variants={itemVariants}>
            <Card
              sx={{
                mb: 4,
                bgcolor: "rgba(26, 32, 39, 0.8)",
                borderRadius: 3,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        background: "linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)",
                        fontSize: "2rem",
                        boxShadow: "0 4px 20px rgba(144,202,249,0.4)",
                      }}
                    >
                      {user?.name ? user.name.slice(0, 2).toUpperCase() : ""}
                    </Avatar>
                  </motion.div>
                  <Box>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: "bold",
                        color: "#fff",
                        mb: 1,
                        textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    >
                      {user?.name}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "rgba(255, 255, 255, 0.7)",
                      }}
                    >
                      {user?.email}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs and Content */}
          <motion.div variants={itemVariants}>
            <Card
              sx={{
                bgcolor: "rgba(26, 32, 39, 0.8)",
                borderRadius: 3,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{
                  borderBottom: 1,
                  borderColor: "rgba(255, 255, 255, 0.12)",
                  "& .MuiTab-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: 500,
                    transition: "all 0.3s ease",
                    "&.Mui-selected": {
                      color: "#90caf9",
                    },
                    "&:hover": {
                      color: "#fff",
                    },
                  },
                  "& .MuiTabs-indicator": {
                    backgroundColor: "#90caf9",
                    height: 3,
                    borderRadius: "3px 3px 0 0",
                  },
                }}
              >
                <Tab
                  icon={<ThumbUp sx={{ fontSize: 20 }} />}
                  iconPosition="start"
                  label="Liked Blogs"
                />
                <Tab
                  icon={<Bookmark sx={{ fontSize: 20 }} />}
                  iconPosition="start"
                  label="Bookmarked"
                />
                <Tab
                  icon={<Comment sx={{ fontSize: 20 }} />}
                  iconPosition="start"
                  label="Commented"
                />
              </Tabs>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box sx={{ p: 3 }}>
                    <Stack spacing={2}>
                      {activeTab === 0 && likedBlogs.map((item) => (
                        <BlogCard 
                          key={item._id} 
                          item={item} 
                          type="liked" 
                          handleReadMore={handleReadMore}
                        />
                      ))}
                      {activeTab === 1 && bookmarkedBlogs.map((item) => (
                        <BlogCard 
                          key={item._id} 
                          item={item} 
                          type="bookmarked" 
                          handleReadMore={handleReadMore}
                        />
                      ))}
                      {activeTab === 2 && commentedBlogs.map((item) => (
                        <BlogCard 
                          key={item._id} 
                          item={item} 
                          type="commented" 
                          handleReadMore={handleReadMore}
                        />
                      ))}
                    </Stack>
                  </Box>
                </motion.div>
              </AnimatePresence>
            </Card>
          </motion.div>
        </Container>
      </Box>

      {/* Blog Dialog */}
      <Dialog
        open={openBlogDialog}
        onClose={handleCloseBlog}
        maxWidth="md"
        fullWidth
        TransitionComponent={motion.div}
        PaperProps={{
          sx: {
            borderRadius: 3,
            bgcolor: "rgba(26, 32, 39, 0.95)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }
        }}
      >
        <Box
          sx={{
            m: 0,
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#90caf9",
              fontWeight: "bold",
            }}
          >
            {selectedBlog?.title}
          </Typography>
          <IconButton
            onClick={handleCloseBlog}
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              "&:hover": { color: "#fff" },
            }}
          >
            <Close />
          </IconButton>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "400px",
            width: "100%",
            p: 2,
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <img
            src={`http://localhost:3001/public/images/${selectedBlog?.image}`}
            alt={selectedBlog?.title}
            style={{
              width: "80%",
              height: "100%",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />
        </Box>

        <DialogContent sx={{ p: 3 }}>
          {selectedBlog && (
            <>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255, 255, 255, 0.9)",
                  mb: 2,
                  lineHeight: 1.8,
                }}
              >
                {selectedBlog.content}
              </Typography>
              <Box
                sx={{
                  mt: 4,
                  pt: 2,
                  borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                >
                  Author: {selectedBlog.author_Name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                >
                  Published: {format(new Date(selectedBlog.createdAt), "PPP")}
                </Typography>
              </Box>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

// Blog Card Component
const BlogCard = ({ item, type, handleReadMore }) => {
  const cardHover = {
    rest: { scale: 1, y: 0 },
    hover: { 
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.3,
        type: "spring",
        stiffness: 400
      }
    }
  };

  return (
    <motion.div
      variants={cardHover}
      initial="rest"
      whileHover="hover"
    >
      <Card
        sx={{
          bgcolor: "rgba(26, 32, 39, 0.8)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: 3,
          transition: "all 0.3s ease",
          "&:hover": {
            borderColor: "#90caf9",
            boxShadow: "0 8px 32px rgba(144,202,249,0.2)",
          },
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              color: "#90caf9",
              mb: 1,
            }}
          >
            {type === 'commented' ? item.blogID?.title : item.blogId?.title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              mb: 2,
              fontSize: '12px'
            }}
          >
            Author: {type === 'commented' ? item.blogID?.author_Name : item.blogId?.author_Name}
          </Typography>
          {type === 'commented' && (
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255, 255, 255, 0.7)",
                mb: 2,
                fontStyle: "italic",
              }}
            >
              Your comment: "{item.comment}"
            </Typography>
          )}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "#90caf9",
                fontWeight: 500,
              }}
            >
              {format(new Date(item.createdAt), "PPP")}
            </Typography>
            <Button
              variant="contained"
              onClick={() => handleReadMore(type === 'commented' ? item.blogID?._id : item.blogId?._id)}
              sx={{
                background: "linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)",
                color: "#fff",
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                "&:hover": {
                  background: "linear-gradient(45deg, #64b5f6 30%, #90caf9 90%)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Read More
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Profile;
