import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  CardMedia,
  Chip,
  Divider,
  Avatar,
  useTheme,
  Stack,
  IconButton,
  Fade,
  Skeleton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CategoryIcon from "@mui/icons-material/Category";
import ShareIcon from "@mui/icons-material/Share";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import CommentIcon from "@mui/icons-material/Comment";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { jwtDecode } from "jwt-decode";
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  WhatsApp as WhatsAppIcon,
  ContentCopy as ContentCopyIcon,
} from "@mui/icons-material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { motion, AnimatePresence } from 'framer-motion';
import SendIcon from "@mui/icons-material/Send";
import DeleteOutline from "@mui/icons-material/DeleteOutline";

function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  // Get token and decode safely
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");
  const decodedToken = token ? jwtDecode(token) : null;

  const [visiblePosts, setVisiblePosts] = useState({});
  const [likedPosts, setLikedPosts] = useState({});
  const [bookmarks, setBookmarks] = useState([]);
  const [isBookmarking, setIsBookmarking] = useState(false);
  const [openCommentDialog, setOpenCommentDialog] = useState(false);
  const [commentValue, setCommentValue] = useState({
    blogID: "",
    userName: "",
    comment: "",
  });
  const [commentData, setCommentData] = useState([]);
  const [commentCounts, setCommentCounts] = useState({});
  const [shareAnchorEl, setShareAnchorEl] = useState(null);
  const [selectedBlogForShare, setSelectedBlogForShare] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [allCategories, setAllCategories] = useState(true);
  const [likes, setLikes] = useState([]);
  const [isLiking, setIsLiking] = useState(false);
  const [likeCounts, setLikeCounts] = useState({});

  // Add state for comments
  const [blogComments, setBlogComments] = useState({});
  const [loadingComments, setLoadingComments] = useState({});

  // Add new state for organized comments
  const [organizedComments, setOrganizedComments] = useState([]);

  const theme = useTheme();

  // Get user data
  const getUser = async () => {
    try {
      if (!token || token === "undefined" || token === "null") {
        setUser(null);
        return;
      }

      if (!decodedToken || !decodedToken.id) {
        localStorage.removeItem("token");
        setUser(null);
        return;
      }

      const response = await axios.get(
        `http://localhost:3001/users/getUserById/${decodedToken.id}`
      );
      
      if (response.data && response.data.Data) {
        setUser(response.data.Data);
      }
    } catch (error) {
      console.log("Error fetching user:", error);
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  // Fetch blogs with error handling
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3001/blog/getBlog");
      if (response.data && response.data.Data) {
        setBlogs(response.data.Data);
        setError(null);
      } else {
        setError("No blogs found");
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
      setError("Failed to load blogs. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch Category Data
  const fetchCategoryData = async () => {
    await axios
      .get("http://localhost:3001/category/getCategory")
      .then((res) => {
        setCategories(res.data.Data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Fetch Category Data by id
  const fetchCategoryDataById = async (id) => {
    await axios
      .get(`http://localhost:3001/blog/getBlogByCategoryId/${id}`)
      .then((res) => {
        // console.log(res.data.Data , 'blogs by category id');
        setBlogs(res.data.Data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    if (e.target.value === "all") {
      setAllCategories(true);
      fetchBlogs(); // This will fetch all blogs
    } else {
      setAllCategories(false);
      fetchCategoryDataById(e.target.value);
    }
  };

  // Handle blog deletion
  const handleDelete = async (blogId) => {
    try {
      if (!token || !decodedToken) {
        navigate("/login");
        return;
      }

      await axios.delete(`http://localhost:3001/blogs/deleteBlog/${blogId}`);
      setBlogs(blogs.filter(blog => blog._id !== blogId));
      
      // Show success message
      setSnackbar({
        open: true,
        message: "Blog deleted successfully",
        severity: "success"
      });
    } catch (error) {
      console.error("Error deleting blog:", error);
      setSnackbar({
        open: true,
        message: "Failed to delete blog",
        severity: "error"
      });
    }
  };

  const handleVisibility = (id) => {
    setVisiblePosts((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  // const getRandomNumber = () => Math.floor(Math.random() * 1000) + 100;

  //  get comment by blog id
  const fetchCommentByBlogId = async (blogId) => {
    try {
      const res = await axios.get(
        `http://localhost:3001/comment/getCommentByBlogId/${blogId}`
      );
      setCommentData(res.data.Data);
    } catch (error) {
      console.error(error);
    }
  };

  // handle comment click
  const handleCommentClick = (blog) => {
    fetchCommentByBlogId(blog._id);
    setOpenCommentDialog(true);
    setCommentValue({
      blogID: blog._id,
      userName: decodedToken.name,
      comment: "",
    });
  };

  // Fetch Comment
  const fetchComment = async () => {
    const res = await axios.get("http://localhost:3001/comment/getComment");
    setCommentData(res.data.Data);
  };

  useEffect(() => {
    fetchComment();
  }, []);

  // Comment Submit
  const handleCommentSubmit = async (blogId) => {
    try {
      if (!commentValue.comment.trim()) return;

      const response = await axios.post(
        "http://localhost:3001/comment/addComment",
        {
          blogID: blogId,
          userName: user.name,
          comment: commentValue.comment.trim()
        }
      );

      // Update comments in state
      setBlogComments(prev => ({
        ...prev,
        [blogId]: [...(prev[blogId] || []), response.data.Data]
      }));

      // Clear comment input
      setCommentValue({
        blogID: "",
        userName: user.name,
        comment: ""
      });

      // Show success message
      setSnackbar({
        open: true,
        message: "Comment added successfully",
        severity: "success"
      });
    } catch (error) {
      console.error("Error adding comment:", error);
      setSnackbar({
        open: true,
        message: "Failed to add comment",
        severity: "error"
      });
    }
  };

  // Add this function to fetch all comments initially
  const fetchAllComments = async () => {
    try {
      setLoadingComments(true);
      
      // Get all blogs first
      const blogsResponse = await axios.get("http://localhost:3001/blog/getBlog");
      const blogs = blogsResponse.data.Data;
      
      // Get all comments
      const commentsResponse = await axios.get("http://localhost:3001/comment/getComment");
      const comments = commentsResponse.data.Data;

      // Organize comments with blog details
      const organized = comments.map(comment => {
        const relatedBlog = blogs.find(blog => blog._id === comment.blogID);
        return {
          ...comment,
          blogTitle: relatedBlog?.title || 'Unknown Blog',
          blogAuthor: relatedBlog?.author_Name || 'Unknown Author',
          createdAt: new Date(comment.createdAt).toLocaleString()
        };
      });

      // Sort by date (newest first)
      organized.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setOrganizedComments(organized);
    } catch (error) {
      console.error("Error fetching comments:", error);
      setError("Failed to load comments");
    } finally {
      setLoadingComments(false);
    }
  };

  // Use useEffect to fetch comments when component mounts
  useEffect(() => {
    fetchAllComments();
  }, []);

  // Handle share menu
  const handleShareClick = (event, blog) => {
    setShareAnchorEl(event.currentTarget);
    setSelectedBlogForShare(blog);
  };

  const handleShareClose = () => {
    setShareAnchorEl(null);
    setSelectedBlogForShare(null);
  };

  // Share functions
  const handleShare = (platform) => {
    const blogUrl = `${window.location.origin}/blog/${selectedBlogForShare._id}`;
    const title = selectedBlogForShare.title;
    let shareUrl;

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(blogUrl)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(blogUrl)}&text=${encodeURIComponent(title)}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogUrl)}`;
        break;
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(title + " " + blogUrl)}`;
        break;
      case "copy":
        navigator.clipboard.writeText(blogUrl);
        setSnackbar({
          open: true,
          message: "Link copied to clipboard!",
          severity: "success",
        });
        handleShareClose();
        return;
      default:
        return;
    }

    window.open(shareUrl, "_blank", "noopener,noreferrer");
    handleShareClose();
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Add function to fetch user's bookmarks
  const fetchUserBookmarks = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/bookmark/getUserBookmark/${decodedToken.id}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );
      const bookmarkedBlogIds = response.data.data.map(
        (bookmark) => bookmark.blogId._id
      );
      setBookmarks(bookmarkedBlogIds);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    }
  };

  // Add useEffect to fetch bookmarks when component mounts
  useEffect(() => {
    if (token) {
      fetchUserBookmarks();
    }
  }, [token]);

  const handleBookmark = async (blogId) => {
    console.log(blogId, "blogid");
    if (!token) {
      setSnackbar({
        open: true,
        message: "Please login to bookmark blogs",
        severity: "warning",
      });
      return;
    }

    try {
      setIsBookmarking(true);
      if (bookmarks.includes(blogId)) {
        // Remove bookmark
        await axios.delete(
          `http://localhost:3001/bookmark/removeBookmark/${decodedToken.id}/${blogId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );
        setBookmarks((prev) => prev.filter((id) => id !== blogId));
        setSnackbar({
          open: true,
          message: "Bookmark removed successfully",
          severity: "success",
        });
      } else {
        // Add bookmark
        await axios.post(
          "http://localhost:3001/bookmark/addBookmark",
          {
            userId: decodedToken.id,
            blogId: blogId,
          },
          {
            headers: {
              Authorization: token,
            },
          }
        );
        setBookmarks((prev) => [...prev, blogId]);
        setSnackbar({
          open: true,
          message: "Blog bookmarked successfully",
          severity: "success",
        });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Error updating bookmark",
        severity: "error",
      });
    } finally {
      setIsBookmarking(false);
    }
  };

  // Add function to fetch user's likes
  const fetchUserLikes = async () => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const response = await axios.get(
          `http://localhost:3001/like/getUserLikes/${decoded.id}`
        );
        const likedBlogIds = response.data.data.map((like) => like.blogId._id);
        setLikes(likedBlogIds);
      } catch (error) {
        console.error("Error fetching likes:", error);
      }
    }
  };

  // Add function to fetch like counts
  const fetchLikeCounts = async () => {
    try {
      const promises = blogs.map((blog) =>
        axios.get(`http://localhost:3001/like/getBlogLikeCount/${blog._id}`)
      );
      const responses = await Promise.all(promises);
      const counts = {};
      responses.forEach((response, index) => {
        counts[blogs[index]._id] = response.data.count;
      });
      setLikeCounts(counts);
    } catch (error) {
      console.error("Error fetching like counts:", error);
    }
  };

  // Add useEffect to fetch likes and counts
  useEffect(() => {
    fetchUserLikes();
    fetchLikeCounts();
  }, [token, blogs]);

  // Add handleLike function
  const handleLike = async (blogId) => {
    if (!token) {
      setSnackbar({
        open: true,
        message: "Please login to like blogs",
        severity: "warning",
      });
      return;
    }

    try {
      setIsLiking(true);
      const decoded = jwtDecode(token);

      if (likes.includes(blogId)) {
        // Remove like
        await axios.delete(
          `http://localhost:3001/like/removeLike/${decoded.id}/${blogId}`
        );
        setLikes((prev) => prev.filter((id) => id !== blogId));
        setLikeCounts((prev) => ({
          ...prev,
          [blogId]: (prev[blogId] || 0) - 1,
        }));
      } else {
        // Add like
        await axios.post("http://localhost:3001/like/addLike", {
          userId: decoded.id,
          blogId: blogId,
        });
        setLikes((prev) => [...prev, blogId]);
        setLikeCounts((prev) => ({
          ...prev,
          [blogId]: (prev[blogId] || 0) + 1,
        }));
      }
    } catch (error) {
      console.error("Error updating like:", error);
      setSnackbar({
        open: true,
        message: "Error updating like",
        severity: "error",
      });
    } finally {
      setIsLiking(false);
    }
  };

  // Add animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const blogCardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    },
    hover: { 
      y: -8,
      transition: { 
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  // Fetch comments for a specific blog
  const fetchBlogComments = async (blogId) => {
    try {
      setLoadingComments(prev => ({ ...prev, [blogId]: true }));
      const response = await axios.get(`http://localhost:3001/comment/getCommentByBlogId/${blogId}`);
      setBlogComments(prev => ({
        ...prev,
        [blogId]: response.data.Data
      }));
    } catch (error) {
      console.error("Error fetching comments:", error);
    } finally {
      setLoadingComments(prev => ({ ...prev, [blogId]: false }));
    }
  };

  useEffect(() => {
    getUser();
    fetchBlogs();
    fetchCategoryData();
  }, []);

  // Update useEffect to fetch comments when blogs are loaded
  useEffect(() => {
    if (blogs.length > 0) {
      blogs.forEach(blog => {
        fetchBlogComments(blog._id);
      });
    }
  }, [blogs]);

  // Comments section JSX
  const renderComments = () => (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        Recent Comments
      </Typography>

      {loadingComments ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : organizedComments.length === 0 ? (
        <Alert severity="info">No comments yet</Alert>
      ) : (
        <Grid container spacing={3}>
          {organizedComments.map((comment) => (
            <Grid item xs={12} key={comment._id}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(145deg, #1A1B1E 0%, #2D2D34 100%)'
                    : 'linear-gradient(145deg, #FFFFFF 0%, #F8F9FA 100%)',
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.05)'
                    : 'rgba(0,0,0,0.05)'}`,
                }}
              >
                <Stack spacing={2}>
                  {/* Blog Title and Author */}
                  <Box>
                    <Typography variant="h6" sx={{ color: 'primary.main', mb: 0.5 }}>
                      {comment.blogTitle}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      by {comment.blogAuthor}
                    </Typography>
                  </Box>

                  <Divider />

                  {/* Comment Content */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: 'secondary.main' }}>
                      {getInitials(comment.userName)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Stack 
                        direction="row" 
                        justifyContent="space-between" 
                        alignItems="center"
                        sx={{ mb: 1 }}
                      >
                        <Typography variant="subtitle1" fontWeight={500}>
                          {comment.userName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {comment.createdAt}
                        </Typography>
                      </Stack>
                      <Typography variant="body1" color="text.secondary">
                        {comment.comment}
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Actions */}
                  {user && (user.name === comment.userName || user.name === comment.blogAuthor) && (
                    <Stack direction="row" justifyContent="flex-end" spacing={1}>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteComment(comment._id)}
                        sx={{ 
                          color: 'error.main',
                          '&:hover': { 
                            bgcolor: 'error.light',
                            color: 'error.dark'
                          }
                        }}
                      >
                        <DeleteOutline fontSize="small" />
                      </IconButton>
                    </Stack>
                  )}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );

  // Handle comment deletion
  const handleDeleteComment = async (commentId) => {
    try {
      if (!token || !decodedToken) {
        navigate("/login");
        return;
      }

      await axios.delete(`http://localhost:3001/comment/deleteComment/${commentId}`);
      
      // Update organized comments
      setOrganizedComments(prevComments => 
        prevComments.filter(comment => comment._id !== commentId)
      );

      // Update blog comments
      setBlogComments(prevBlogComments => {
        const updatedComments = { ...prevBlogComments };
        Object.keys(updatedComments).forEach(blogId => {
          updatedComments[blogId] = updatedComments[blogId].filter(
            comment => comment._id !== commentId
          );
        });
        return updatedComments;
      });

      // Show success message
      setSnackbar({
        open: true,
        message: "Comment deleted successfully",
        severity: "success"
      });

      // Refresh comments
      fetchAllComments();
    } catch (error) {
      console.error("Error deleting comment:", error);
      setSnackbar({
        open: true,
        message: "Failed to delete comment",
        severity: "error"
      });
    }
  };

  if (!token) {
    return navigate("/login");
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
      ) : (
        <>
          <Container maxWidth="lg" sx={{ pt: 4, pb: 2 }}>
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <FormControl
                fullWidth
                sx={{
                  maxWidth: 300,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    background: theme.palette.mode === 'dark' 
                      ? 'rgba(255,255,255,0.05)' 
                      : 'rgba(0,0,0,0.02)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: theme.palette.mode === 'dark' 
                        ? 'rgba(255,255,255,0.08)' 
                        : 'rgba(0,0,0,0.04)',
                      transform: 'translateY(-2px)'
                    }
                  }
                }}
              >
                <InputLabel id="category-select-label">
                  <Stack direction="row" spacing={1} alignItems="center">
                    {/* <CategoryIcon fontSize="small" /> */}
                    <span>Filter by Category</span>
                  </Stack>
                </InputLabel>
                <Select
                  labelId="category-select-label"
                  onChange={handleCategoryChange}
                  value={selectedCategory}
                  label={
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CategoryIcon fontSize="small" />
                      <span>Filter by Category</span>
                    </Stack>
                  }
                >
                  <MenuItem
                    value="all"
                    onClick={() => fetchBlogs()}
                    sx={{
                      borderRadius: 1,
                      mx: 0.5,
                      my: 0.25,
                      "&:hover": {
                        backgroundColor: "primary.light",
                        color: "primary.contrastText",
                      },
                      "&.Mui-selected": {
                        backgroundColor: "primary.main",
                        color: "primary.contrastText",
                        "&:hover": {
                          backgroundColor: "primary.dark",
                        },
                      },
                    }}
                  >
                    All Categories
                  </MenuItem>
                  {categories.map((category) => (
                    <MenuItem
                      key={category._id}
                      value={category._id}
                      onClick={() => fetchCategoryDataById(category._id)}
                      sx={{
                        borderRadius: 1,
                        mx: 0.5,
                        my: 0.25,
                        "&:hover": {
                          backgroundColor: "primary.light",
                          color: "primary.contrastText",
                        },
                        "&.Mui-selected": {
                          backgroundColor: "primary.main",
                          color: "primary.contrastText",
                          "&:hover": {
                            backgroundColor: "primary.dark",
                          },
                        },
                      }}
                    >
                      {category.blogCategory}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </motion.div>
          </Container>

          <Container
            maxWidth="lg"
            sx={{
              py: 4,
              animation: "fadeIn 0.5s ease-in",
              "@keyframes fadeIn": {
                "0%": {
                  opacity: 0,
                  transform: "translateY(20px)",
                },
                "100%": {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence>
                {blogs.map((blog) => (
                  <motion.div
                    key={blog._id}
                    variants={blogCardVariants}
                    whileHover="hover"
                    layout
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        mb: 4,
                        borderRadius: 4,
                        overflow: 'hidden',
                        background: theme.palette.mode === 'dark' 
                          ? 'linear-gradient(145deg, rgba(26,32,39,0.9), rgba(28,35,43,0.9))' 
                          : 'linear-gradient(145deg, rgba(255,255,255,0.9), rgba(245,245,245,0.9))',
                        backdropFilter: 'blur(10px)',
                        border: `1px solid ${theme.palette.mode === 'dark' 
                          ? 'rgba(255,255,255,0.1)' 
                          : 'rgba(0,0,0,0.1)'}`,
                        boxShadow: theme.palette.mode === 'dark'
                          ? '0 8px 32px rgba(0,0,0,0.2)'
                          : '0 8px 32px rgba(0,0,0,0.1)',
                      }}
                    >
                      {/* Header Section with Author Info and Category */}
                      <Box sx={{ p: 3, pb: 2 }}>
                        <motion.div
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar
                              sx={{
                                width: 50,
                                height: 50,
                                background: 'linear-gradient(45deg, #6c5ce7, #a8a4e6)',
                                boxShadow: '0 4px 12px rgba(108,92,231,0.2)',
                                transform: 'rotate(-5deg)',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  transform: 'rotate(5deg) scale(1.1)'
                                }
                              }}
                            >
                              {getInitials(blog.author_Name)}
                            </Avatar>
                            <Box flex={1}>
                              <Typography variant="subtitle1" fontWeight="bold">
                                {blog.author_Name}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <AccessTimeIcon
                                  sx={{ fontSize: 16, color: "text.secondary" }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                  {new Date(blog.createdAt).toLocaleDateString(
                                    "en-US",
                                    {
                                      day: "numeric",
                                      month: "long",
                                      year: "numeric",
                                    }
                                  )}
                                </Typography>
                              </Stack>
                            </Box>
                            <Chip
                              label={blog.catID.blogCategory}
                              color="primary"
                              size="small"
                              sx={{
                                borderRadius: 2,
                                "&:hover": { transform: "scale(1.05)" },
                                transition: "transform 0.2s ease",
                                background:
                                  "linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)",
                              }}
                            />
                          </Stack>
                        </motion.div>
                      </Box>

                      {/* Image and Content Grid */}
                      <Grid container spacing={3} sx={{ p: 3 }}>
                        <Grid item xs={12} md={6}>
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Box
                              sx={{
                                position: 'relative',
                                height: 350,
                                borderRadius: 4,
                                overflow: 'hidden',
                                boxShadow: '0 15px 25px rgba(0,0,0,0.2)'
                              }}
                            >
                              <CardMedia
                                component="img"
                                image={`http://localhost:3001/public/images/${blog.image}`}
                                alt={blog.title}
                                sx={{
                                  height: "100%",
                                  width: "100%",
                                  objectFit: "cover",
                                  transition: "transform 0.5s ease",
                                  "&:hover": {
                                    transform: "scale(1.05)",
                                  },
                                }}
                              />
                              <Box
                                sx={{
                                  position: "absolute",
                                  bottom: 0,
                                  left: 0,
                                  right: 0,
                                  background:
                                    "linear-gradient(transparent, rgba(0,0,0,0.7))",
                                  color: "white",
                                  p: 2,
                                }}
                              >
                                <Typography
                                  variant="h5"
                                  fontWeight="bold"
                                  gutterBottom
                                >
                                  {blog.title}
                                </Typography>
                              </Box>
                            </Box>
                          </motion.div>
                        </Grid>

                        {/* Content Section */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 3 }}>
                            <Typography
                              variant="body1"
                              sx={{
                                color: "text.secondary",
                                lineHeight: 1.8,
                                ...(!visiblePosts[blog._id] && {
                                  display: "-webkit-box",
                                  WebkitLineClamp: 6,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                }),
                              }}
                            >
                              {blog.content}
                            </Typography>

                            <Button
                              variant="text"
                              onClick={() => handleVisibility(blog._id)}
                              endIcon={
                                visiblePosts[blog._id] ? (
                                  <KeyboardArrowUpIcon />
                                ) : (
                                  <KeyboardArrowDownIcon />
                                )
                              }
                              sx={{
                                mt: 2,
                                textTransform: "none",
                                fontWeight: 500,
                                color: "primary.main",
                                borderRadius: 2,
                                px: 2,
                                "&:hover": {
                                  bgcolor: "action.hover",
                                  transform: "translateY(-2px)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            >
                              {visiblePosts[blog._id] ? "Show Less" : "Read More"}
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>

                      {/* Actions Section */}
                      <Box sx={{ px: 3, pb: 2 }}>
                        <Divider sx={{ 
                          mb: 2,
                          background: theme.palette.mode === 'dark' 
                            ? 'rgba(255,255,255,0.1)' 
                            : 'rgba(0,0,0,0.1)'
                        }} />
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            justifyContent="space-between"
                          >
                            <Stack direction="row" spacing={2}>
                              <Button
                                startIcon={
                                  likes.includes(blog._id) ? (
                                    <ThumbUpIcon />
                                  ) : (
                                    <ThumbUpOutlinedIcon />
                                  )
                                }
                                onClick={() => handleLike(blog._id)}
                                disabled={isLiking}
                                color={
                                  likes.includes(blog._id) ? "primary" : "inherit"
                                }
                                sx={{
                                  borderRadius: 2,
                                  px: 3,
                                  "&:hover": {
                                    transform: "translateY(-2px)",
                                    bgcolor: likes.includes(blog._id)
                                      ? "primary.dark"
                                      : "action.hover",
                                  },
                                  transition: "all 0.2s ease",
                                }}
                              >
                                {likeCounts[blog._id] || 0}
                              </Button>

                              <Button
                                startIcon={<CommentIcon />}
                                onClick={() => handleCommentClick(blog)}
                                sx={{
                                  borderRadius: 2,
                                  px: 3,
                                  "&:hover": {
                                    transform: "translateY(-2px)",
                                    bgcolor: "action.hover",
                                  },
                                  transition: "all 0.2s ease",
                                }}
                              >
                                {commentCounts[blog._id] || 0}
                              </Button>
                            </Stack>

                            <Stack direction="row" spacing={1}>
                              <IconButton
                                onClick={(e) => handleShareClick(e, blog)}
                                sx={{
                                  transition: "all 0.3s ease",
                                  "&:hover": {
                                    transform: "scale(1.1) rotate(10deg)",
                                    color: "primary.main",
                                    bgcolor: "action.hover",
                                  },
                                }}
                              >
                                <ShareIcon />
                              </IconButton>

                              <IconButton
                                onClick={() => handleBookmark(blog._id)}
                                disabled={isBookmarking}
                                color={
                                  bookmarks.includes(blog._id) ? "primary" : "default"
                                }
                                sx={{
                                  transition: "all 0.3s ease",
                                  "&:hover": {
                                    transform: "scale(1.1)",
                                    bgcolor: "action.hover",
                                  },
                                }}
                              >
                                {bookmarks.includes(blog._id) ? (
                                  <BookmarkIcon />
                                ) : (
                                  <BookmarkBorderIcon />
                                )}
                              </IconButton>

                              <IconButton
                                onClick={() => navigate(`/edit-blog/${blog._id}`)}
                                sx={{
                                  transition: "all 0.3s ease",
                                  "&:hover": {
                                    transform: "scale(1.1) rotate(-10deg)",
                                    color: "primary.main",
                                    bgcolor: "action.hover",
                                  },
                                }}
                              >
                                <EditIcon />
                              </IconButton>

                              <IconButton
                                onClick={() => handleDelete(blog._id)}
                                sx={{
                                  transition: "all 0.3s ease",
                                  "&:hover": {
                                    transform: "scale(1.1) rotate(10deg)",
                                    color: "error.main",
                                    bgcolor: "error.light",
                                  },
                                }}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </Stack>
                          </Stack>
                        </motion.div>
                      </Box>

                      {/* Share Menu with Animation */}
                      <Menu
                        anchorEl={shareAnchorEl}
                        open={Boolean(shareAnchorEl)}
                        onClose={handleShareClose}
                        TransitionComponent={Fade}
                        sx={{ mt: 1 }}
                        PaperProps={{
                          elevation: 8,
                          sx: {
                            borderRadius: 3,
                            minWidth: 250,
                            overflow: "visible",
                            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.15))",
                            "&:before": {
                              content: '""',
                              display: "block",
                              position: "absolute",
                              top: 0,
                              right: 14,
                              width: 10,
                              height: 10,
                              bgcolor: "background.paper",
                              transform: "translateY(-50%) rotate(45deg)",
                              zIndex: 0,
                            },
                          },
                        }}
                      >
                        <Box sx={{ py: 1 }}>
                          <Typography
                            variant="subtitle2"
                            sx={{ px: 2, pb: 1, color: "text.secondary" }}
                          >
                            Share via
                          </Typography>
                          {[
                            {
                              icon: <FacebookIcon />,
                              name: "Facebook",
                              color: "#1877f2",
                              platform: "facebook",
                            },
                            {
                              icon: <TwitterIcon />,
                              name: "Twitter",
                              color: "#1da1f2",
                              platform: "twitter",
                            },
                            {
                              icon: <LinkedInIcon />,
                              name: "LinkedIn",
                              color: "#0077b5",
                              platform: "linkedin",
                            },
                            {
                              icon: <WhatsAppIcon />,
                              name: "WhatsApp",
                              color: "#25d366",
                              platform: "whatsapp",
                            },
                          ].map((item) => (
                            <MenuItem
                              key={item.platform}
                              onClick={() => handleShare(item.platform)}
                              sx={{
                                py: 1.5,
                                mx: 1,
                                borderRadius: 2,
                                "&:hover": {
                                  bgcolor: `${item.color}15`,
                                },
                              }}
                            >
                              <ListItemIcon sx={{ color: item.color }}>
                                {item.icon}
                              </ListItemIcon>
                              <ListItemText
                                primary={item.name}
                                primaryTypographyProps={{
                                  sx: { fontWeight: 500 },
                                }}
                              />
                            </MenuItem>
                          ))}
                          <Divider sx={{ my: 1 }} />
                          <MenuItem
                            onClick={() => handleShare("copy")}
                            sx={{
                              py: 1.5,
                              mx: 1,
                              borderRadius: 2,
                              "&:hover": {
                                bgcolor: "action.hover",
                              },
                            }}
                          >
                            <ListItemIcon>
                              <ContentCopyIcon />
                            </ListItemIcon>
                            <ListItemText
                              primary="Copy Link"
                              primaryTypographyProps={{
                                sx: { fontWeight: 500 },
                              }}
                            />
                          </MenuItem>
                        </Box>
                      </Menu>

                      {/* Comments Section */}
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                          Comments
                        </Typography>
                        
                        {loadingComments[blog._id] ? (
                          <CircularProgress size={20} />
                        ) : blogComments[blog._id]?.length > 0 ? (
                          <Stack spacing={2}>
                            {blogComments[blog._id].map((comment) => (
                              <Paper 
                                key={comment._id}
                                elevation={0}
                                sx={{
                                  p: 2,
                                  bgcolor: theme.palette.mode === 'dark' 
                                    ? 'rgba(255,255,255,0.05)' 
                                    : 'rgba(0,0,0,0.02)',
                                  borderRadius: 2
                                }}
                              >
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                  <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                                    {getInitials(comment.userName)}
                                  </Avatar>
                                  <Box sx={{ flexGrow: 1 }}>
                                    <Stack 
                                      direction="row" 
                                      justifyContent="space-between" 
                                      alignItems="center"
                                    >
                                      <Typography variant="subtitle2">
                                        {comment.userName}
                                      </Typography>
                                      <Typography variant="caption" color="text.secondary">
                                        {new Date(comment.createdAt).toLocaleString()}
                                      </Typography>
                                    </Stack>
                                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                                      {comment.comment}
                                    </Typography>
                                  </Box>
                                </Stack>
                              </Paper>
                            ))}
                          </Stack>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            No comments yet
                          </Typography>
                        )}

                        {/* Add Comment Form */}
                        {user && (
                          <Box sx={{ mt: 2 }}>
                            <TextField
                              fullWidth
                              size="small"
                              placeholder="Write a comment..."
                              value={commentValue.comment}
                              onChange={(e) => setCommentValue({
                                ...commentValue,
                                blogID: blog._id,
                                userName: user.name,
                                comment: e.target.value
                              })}
                              InputProps={{
                                endAdornment: (
                                  <IconButton 
                                    size="small"
                                    onClick={() => handleCommentSubmit(blog._id)}
                                    disabled={!commentValue.comment}
                                  >
                                    <SendIcon />
                                  </IconButton>
                                )
                              }}
                            />
                          </Box>
                        )}
                      </Box>
                    </Paper>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            <Dialog
              open={openCommentDialog}
              onClose={() => setOpenCommentDialog(false)}
              maxWidth="sm"
              fullWidth
              PaperProps={{
                sx: {
                  borderRadius: 3,
                  background: theme.palette.mode === 'dark' 
                    ? 'linear-gradient(145deg, #1A2027, #1F262E)' 
                    : 'linear-gradient(145deg, #FFFFFF, #F5F5F5)',
                  boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
                }
              }}
              TransitionComponent={motion.div}
            >
              <DialogTitle>Comments</DialogTitle>
              <DialogContent>
                <Stack spacing={3} sx={{ mt: 2 }}>
                  {/* Existing Comments */}
                  {commentData.map((comment) => (
                    <Paper
                      key={comment._id}
                      elevation={0}
                      sx={{
                        p: 2,
                        bgcolor:
                          theme.palette.mode === "dark"
                            ? "grey.800"
                            : "grey.50",
                        borderRadius: 2,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                        sx={{ mb: 1 }}
                      >
                        <Avatar sx={{ bgcolor: "primary.main" }}>
                          {getInitials(comment.userName)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2">
                            {comment.userName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(comment.createdAt).toLocaleString()}
                          </Typography>
                        </Box>
                      </Stack>
                      <Typography variant="body2">{comment.comment}</Typography>
                    </Paper>
                  ))}

                  {/* New Comment Form */}
                  <Box sx={{ mt: 3 }}>
                    <TextField
                      fullWidth
                      label="Write a comment..."
                      multiline
                      rows={3}
                      value={commentValue.comment}
                      onChange={(e) =>
                        setCommentValue({
                          ...commentValue,
                          comment: e.target.value,
                        })
                      }
                      sx={{ mb: 2 }}
                    />
                  </Box>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ pb: 2 }}>
                <Button onClick={() => setOpenCommentDialog(false)}>
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={() => handleCommentSubmit(commentValue.blogID)}
                  disabled={!commentValue.comment}
                >
                  Post Comment
                </Button>
              </DialogActions>
            </Dialog>

            {/* Snackbar for copy link */}
            <Snackbar
              open={snackbar.open}
              autoHideDuration={6000}
              onClose={handleSnackbarClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
              TransitionComponent={motion.div}
            >
              <Alert
                onClose={handleSnackbarClose}
                severity={snackbar.severity}
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  background: theme.palette.mode === 'dark' 
                    ? 'linear-gradient(145deg, #1A2027, #1F262E)' 
                    : 'linear-gradient(145deg, #FFFFFF, #F5F5F5)',
                }}
              >
                {snackbar.message}
              </Alert>
            </Snackbar>
          </Container>

          {/* Add the comments section */}
          {renderComments()}
        </>
      )}
    </Container>
  );
}

export default Blog;
