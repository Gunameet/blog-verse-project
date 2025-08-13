import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  Stack,
  Divider,
  IconButton,
  Alert,
  CircularProgress,
  useTheme,
} from '@mui/material';
import { DeleteOutline, Reply } from '@mui/icons-material';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { motion, AnimatePresence } from 'framer-motion';

function CreatorComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const theme = useTheme();

  // Get token and decode safely
  const token = localStorage.getItem("token");
  const decodedToken = token ? jwtDecode(token) : null;

  // Styles
  const styles = {
    commentCard: {
      background: theme.palette.mode === 'dark'
        ? 'linear-gradient(145deg, #1A1B1E 0%, #2D2D34 100%)'
        : 'linear-gradient(145deg, #FFFFFF 0%, #F8F9FA 100%)',
      boxShadow: theme.palette.mode === 'dark'
        ? '0 8px 32px rgba(0, 0, 0, 0.3)'
        : '0 8px 32px rgba(0, 0, 0, 0.1)',
      borderRadius: 3,
      p: 3,
      mb: 2,
      border: `1px solid ${theme.palette.mode === 'dark' 
        ? 'rgba(255,255,255,0.05)' 
        : 'rgba(0,0,0,0.05)'}`,
    },
    blogTitle: {
      color: theme.palette.mode === 'dark' ? '#E3E3E3' : '#2D2D34',
      fontWeight: 600,
    },
    commentText: {
      color: theme.palette.mode === 'dark' ? '#B2B2B2' : '#666666',
      lineHeight: 1.7,
    }
  };

  // Fetch user's blogs and their comments
  const fetchCreatorComments = async () => {
    try {
      if (!decodedToken || !decodedToken.id) {
        setError("Please login to view comments");
        return;
      }

      // First get the user's blogs
      const response = await axios.get(`http://localhost:3001/blog/getBlog`);
      // Filter blogs by author
      const userBlogs = response.data.Data.filter(
        blog => blog.author_Name === decodedToken.name
      );

      if (!userBlogs.length) {
        setComments([]);
        setLoading(false);
        return;
      }

      // Fetch comments for each blog
      const commentsPromises = userBlogs.map(blog => 
        axios.get(`http://localhost:3001/comment/getCommentByBlogId/${blog._id}`)
      );

      const commentsResponses = await Promise.all(commentsPromises);
      
      // Combine blog info with comments
      const allComments = commentsResponses.flatMap((response, index) => {
        const blog = userBlogs[index];
        return response.data.Data.map(comment => ({
          ...comment,
          blogTitle: blog.title,
          blogId: blog._id
        }));
      });

      setComments(allComments);
      setError(null);
    } catch (err) {
      console.error("Error fetching comments:", err);
      setError("Failed to load comments. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Delete comment
  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`http://localhost:3001/comment/deleteComment/${commentId}`);
      setComments(comments.filter(comment => comment._id !== commentId));
    } catch (error) {
      console.error("Error deleting comment:", error);
      setError("Failed to delete comment");
    }
  };

  useEffect(() => {
    if (decodedToken && decodedToken.name) {
      fetchCreatorComments();
    }
  }, [decodedToken]);

  // Get initials for avatar
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
        Comments on Your Blogs
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
      ) : comments.length === 0 ? (
        <Alert severity="info">No comments found on your blogs yet.</Alert>
      ) : (
        <AnimatePresence>
          {comments.map((comment) => (
            <motion.div
              key={comment._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Paper sx={styles.commentCard}>
                <Stack spacing={2}>
                  <Typography variant="h6" sx={styles.blogTitle}>
                    {comment.blogTitle}
                  </Typography>
                  <Divider />
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      {getInitials(comment.userName)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="subtitle1" fontWeight={500}>
                          {comment.userName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(comment.createdAt).toLocaleString()}
                        </Typography>
                      </Stack>
                      <Typography sx={styles.commentText}>
                        {comment.comment}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" justifyContent="flex-end" spacing={1}>
                    <IconButton 
                      size="small"
                      onClick={() => handleDeleteComment(comment._id)}
                      sx={{ color: 'error.main' }}
                    >
                      <DeleteOutline />
                    </IconButton>
                    <IconButton size="small">
                      <Reply />
                    </IconButton>
                  </Stack>
                </Stack>
              </Paper>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </Container>
  );
}

export default CreatorComments; 