import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  MenuItem,
  Snackbar,
  Alert,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from 'jwt-decode'
import { motion } from 'framer-motion';

// Styled components
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(2),
  background: theme.palette.mode === 'dark' 
    ? 'linear-gradient(145deg, rgba(26,32,39,0.9), rgba(28,35,43,0.9))'
    : 'linear-gradient(145deg, #ffffff, #f5f5f5)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${theme.palette.mode === 'dark' 
    ? 'rgba(255,255,255,0.1)' 
    : 'rgba(0,0,0,0.1)'}`,
  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
}));

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

// Animation variants
const containerVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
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

function PostBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [updateBlog, setUpdateBlog] = useState(null);
  const [userData , setUserData] = useState(null)
  const token = localStorage.getItem('token');
  const decodedToken = token ? jwtDecode(token) : null;

  const userID = decodedToken.id

  

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
    autoHideDuration: 6000,
    variant: "filled",
  });

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  // Fetch User Data
  const fetchUserData = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/users/getUserById/${userID}`);
      setUserData(res.data.Data);

      setValue(prev => ({
        ...prev,
        author_Name: res.data.Data.name,
        address: res.data.Data.email
      }));
    } catch (err) {
      console.log(err, 'error');
    }
  }

  useEffect(() => {
    fetchUserData();
  }, []);

  // Form Data
  const [value, setValue] = useState({
    title: "",
    content: "",
    author_Name: "",
    address: "",
    catID: "",
    image: "",
  });
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [blogCategory, setBlogCategory] = useState("");

  useEffect(() => {
    if (updateBlog) {
      setValue({
        title: updateBlog.title || "",
        content: updateBlog.content || "",
        author_Name: userData.name || "",
        address: userData.email || "",
        catID: updateBlog.catID._id || "",
        image: updateBlog.image || "",
      });
      if (updateBlog.image) {
        setImagePreview(updateBlog.image);
        setImage(null);
      }
    }
  }, [updateBlog]);

  // Fetch Categories
  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:3001/category/getCategory");
    setCategories(res.data.Data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleInput = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  // Add New Category
  const handleAddCategory = async () => {
    axios.post('http://localhost:3001/category/addCategory', {
      blogCategory: blogCategory
    })
    .then(res => {
      setShowAddCategory(false);
      setBlogCategory("");
      fetchCategories();
    })
    .catch(err => {
      console.log(err , 'err');
    })
  }

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", value.title);
    formData.append("content", value.content);
    formData.append("author_Name", userData.name);
    formData.append("address", userData.email);
    formData.append("catID", value.catID);

    // Only append new image if it exists
    if (image) {
      formData.append("image", image);
    } else if (value.image) {
      // Keep existing image if no new image is selected
      formData.append("image", value.image);
    }

    if (isEditing) {
      try {
        const res = await axios.patch(`http://localhost:3001/blog/updateBlog/${id}`, formData);
        if (res.status === 200) {
          navigate('/blogs');
          setSnackbar({
            open: true,
            message: "Blog updated successfully!",
            severity: "success",
          });
        }
      } catch (error) {
        setSnackbar({
          open: true,
          message: "Failed to update blog.",
          severity: "error",
        });
      }
    } else {
      try {
        const res = await axios.post(
          "http://localhost:3001/blog/addBlog",
          formData
        );
        if (res.status === 200) {
          navigate("/blogs");
          setSnackbar({
            open: true,
            message: "Blog added successfully!",
            severity: "success",
          });
        }
      } catch (error) {
        setSnackbar({
          open: true,
          message: "Failed to add blog.",
          severity: "error",
        });
      }
    }
  };

  // Fetch Blog Data For Update
  const fatchBlogData = async () => {
    const res = await axios.get(`http://localhost:3001/blog/getBlog/${id}`);
    setUpdateBlog(res.data.Data);
    setIsEditing(true);
    setImagePreview(res.data.Data.image);
  };

  useEffect(() => {
    if (id) {
      fatchBlogData();
    } else {
      // console.log("No ID provided.");
    }
  }, [id]);

  return (
    <>
      {
        token ? <>
          {userData ? (
            <Container 
              component={motion.div}
              variants={containerVariants}
              initial="initial"
              animate="animate"
              maxWidth="md" 
              sx={{ 
                py: 8,
                position: 'relative',
                zIndex: 1 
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
                  position: 'fixed',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '800px',
                  height: '800px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(144,202,249,0.1) 0%, rgba(144,202,249,0) 70%)',
                  filter: 'blur(20px)',
                  zIndex: -1,
                }}
              />

              <motion.div variants={itemVariants}>
                <Typography
                  variant="h4"
                  gutterBottom
                  fontWeight="bold"
                  align="center"
                  fontFamily="Outfit"
                  sx={{
                    mb: 4,
                    background: (theme) => theme.palette.mode === 'dark'
                      ? 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)'
                      : 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
                  }}
                >
                  {updateBlog ? 'Update Blog Post' : 'Create New Blog Post'}
                </Typography>
              </motion.div>

              <StyledPaper component={motion.div} variants={itemVariants}>
                <form>
                  <Stack spacing={4}>
                    <motion.div variants={itemVariants}>
                      <TextField
                        label="Blog Title"
                        name="title"
                        fullWidth
                        required
                        variant="outlined"
                        onChange={handleInput}
                        value={value.title}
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

                    {/* Hidden fields */}
                    <TextField
                      label="Author Name"
                      name="author_Name"
                      value={userData.name}
                      sx={{ display: 'none' }}
                    />
                    <TextField
                      type="email"
                      label="Email"
                      name="address"
                      value={userData.email}
                      sx={{ display: 'none' }}
                    />

                    {/* Category Selection */}
                    <motion.div variants={itemVariants}>
                      <Box sx={{ mb: 2 }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                          <TextField
                            select
                            label="Category"
                            name="catID"
                            fullWidth
                            required
                            onChange={handleInput}
                            value={value.catID}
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
                          >
                            {categories.map((category) => (
                              <MenuItem key={category._id} value={category._id}>
                                {category.blogCategory}
                              </MenuItem>
                            ))}
                          </TextField>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Button
                              variant="outlined"
                              onClick={() => setShowAddCategory(!showAddCategory)}
                              sx={{
                                minWidth: 'auto',
                                whiteSpace: 'nowrap',
                                borderRadius: 2,
                                borderWidth: 2,
                                '&:hover': {
                                  borderWidth: 2,
                                  transform: 'translateY(-2px)',
                                },
                              }}
                            >
                              {showAddCategory ? 'Cancel' : 'Add New'}
                            </Button>
                          </motion.div>
                        </Stack>

                        {/* Add Category Form */}
                        {showAddCategory && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Paper sx={{ p: 2, mb: 2, bgcolor: 'background.paper', borderRadius: 2 }}>
                              <Stack direction="row" spacing={2}>
                                <TextField
                                  fullWidth
                                  label="New Category Name"
                                  value={blogCategory}
                                  onChange={(e) => setBlogCategory(e.target.value)}
                                  size="small"
                                  sx={{
                                    '& .MuiOutlinedInput-root': {
                                      borderRadius: 2,
                                    },
                                  }}
                                />
                                <motion.div
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Button 
                                    variant="contained"
                                    onClick={() => {
                                      handleAddCategory();
                                      setBlogCategory("");
                                      setShowAddCategory(false);
                                    }}
                                    sx={{
                                      borderRadius: 2,
                                      background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
                                    }}
                                  >
                                    Add
                                  </Button>
                                </motion.div>
                              </Stack>
                            </Paper>
                          </motion.div>
                        )}
                      </Box>
                    </motion.div>

                    {/* Image Upload */}
                    <motion.div variants={itemVariants}>
                      <Box>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            component="label"
                            variant="outlined"
                            startIcon={<CloudUploadIcon />}
                            sx={{
                              mb: 2,
                              borderRadius: 2,
                              borderWidth: 2,
                              '&:hover': {
                                borderWidth: 2,
                                transform: 'translateY(-2px)',
                              },
                            }}
                          >
                            Upload Cover Image
                            <VisuallyHiddenInput
                              type="file"
                              multiple={false}
                              accept="image/*"
                              onChange={handleImage}
                            />
                          </Button>
                        </motion.div>

                        {/* Image Preview */}
                        {imagePreview && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Box
                              sx={{
                                mt: 2,
                                position: "relative",
                                width: "50%",
                                height: "300px",
                                borderRadius: 3,
                                overflow: "hidden",
                                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                              }}
                            >
                              <img
                                src={
                                  image
                                    ? URL.createObjectURL(image)
                                    : `http://localhost:3001/public/images/${imagePreview}`
                                }
                                alt="Preview"
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />
                              <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <IconButton
                                  onClick={() => {
                                    if (isEditing) {
                                      setImage(null);
                                      setImagePreview(updateBlog.image);
                                    } else {
                                      setImagePreview(null);
                                      setImage(null);
                                    }
                                  }}
                                  sx={{
                                    position: "absolute",
                                    top: 8,
                                    right: 8,
                                    bgcolor: "background.paper",
                                    "&:hover": {
                                      bgcolor: "error.light",
                                      color: "white",
                                    },
                                  }}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </motion.div>
                            </Box>
                          </motion.div>
                        )}

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "block", mt: 1 }}
                        >
                          {image ? `Selected file: ${image.name}` : "No file selected"}
                        </Typography>
                      </Box>
                    </motion.div>

                    {/* Blog Content */}
                    <motion.div variants={itemVariants}>
                      <TextField
                        label="Blog Content"
                        name="content"
                        multiline
                        rows={8}
                        fullWidth
                        required
                        variant="outlined"
                        onChange={handleInput}
                        value={value.content}
                        placeholder="Write your blog content here..."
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

                    {/* Submit Button */}
                    <motion.div
                      variants={itemVariants}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        onClick={handleSubmit}
                        sx={{
                          mt: 4,
                          py: 1.5,
                          width: '100%',
                          fontSize: "1.1rem",
                          textTransform: "none",
                          borderRadius: 2,
                          background: 'linear-gradient(45deg, #90caf9 30%, #64b5f6 90%)',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                          '&:hover': {
                            background: 'linear-gradient(45deg, #64b5f6 30%, #90caf9 90%)',
                            boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                          },
                        }}
                      >
                        {updateBlog ? 'Update Blog' : 'Publish Blog'}
                      </Button>
                    </motion.div>
                  </Stack>
                </form>
              </StyledPaper>

              {/* Snackbar */}
              <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                TransitionComponent={motion.div}
              >
                <Alert
                  onClose={handleSnackbarClose}
                  severity={snackbar.severity}
                  variant="filled"
                  sx={{
                    width: '100%',
                    borderRadius: 2,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  }}
                >
                  {snackbar.message}
                </Alert>
              </Snackbar>
            </Container>
          ) : (
            <Box 
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh' 
              }}
            >
              <CircularProgress />
            </Box>
          )}
        </> : <> {navigate('signup')} </>
      }

    </>
  );
}

export default PostBlog;
