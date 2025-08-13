import React, { useEffect, useState } from "react";
import {
  styled,
  useTheme,
  createTheme,
  ThemeProvider,
} from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { FaBook, FaPencilAlt, FaUser } from "react-icons/fa";
import { MdLogout, MdOutlinePostAdd } from "react-icons/md";
import { Routes, Route, useNavigate, Outlet } from "react-router-dom";
import Blog from "../Pages/Blog";
import HomePage from "../Pages/HomePage";
import PostBlog from "../Pages/PostBlog";
import { BiUserPlus } from "react-icons/bi";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import ErrorPage from "../Pages/ErrorPage";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { motion } from 'framer-motion';
import './Home.css';
import { Comment as CommentIcon } from '@mui/icons-material';

const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

function Home() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem("theme-mode");
    return savedMode || "dark";
  });
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const getUser = async () => {
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        axios
          .get(`http://localhost:3001/users/getUserById/${decodedToken.id}`)
          .then((res) => {
            setUser(res.data.Data);
          })
          .catch((err) => {
            console.log(err, "err");
            localStorage.removeItem("token");
          });
      } catch (error) {
        console.log("Token decode error:", error);
        localStorage.removeItem("token");
      }
    }
  };
  useEffect(() => {
    getUser();
  }, [token]);

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: mode,
          primary: {
            main: mode === 'dark' ? '#845EC2' : '#4B4453',
            light: mode === 'dark' ? '#B39CD0' : '#625B71',
            dark: mode === 'dark' ? '#6B4F9C' : '#33302E',
          },
          secondary: {
            main: mode === 'dark' ? '#FF6F91' : '#00C9A7',
            light: mode === 'dark' ? '#FFA5B9' : '#4AD3BE',
            dark: mode === 'dark' ? '#D44D6E' : '#00A086',
          },
          background: {
            default: mode === 'dark' ? '#1A1B1E' : '#F8F9FA',
            paper: mode === 'dark' ? '#2D2D34' : '#FFFFFF',
          },
          text: {
            primary: mode === 'dark' ? '#E3E3E3' : '#2D2D34',
            secondary: mode === 'dark' ? '#B2B2B2' : '#666666',
          },
        },
        components: {
          MuiDrawer: {
            styleOverrides: {
              paper: {
                background: mode === 'dark'
                  ? 'linear-gradient(145deg, #2D2D34 0%, #1A1B1E 100%)'
                  : 'linear-gradient(145deg, #4B4453 0%, #625B71 100%)',
                boxShadow: mode === 'dark'
                  ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                  : '0 8px 32px rgba(0, 0, 0, 0.1)',
                borderRight: `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                background: mode === 'dark'
                  ? 'linear-gradient(145deg, #845EC2 0%, #6B4F9C 100%)'
                  : 'linear-gradient(145deg, #4B4453 0%, #33302E 100%)',
                boxShadow: mode === 'dark'
                  ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                  : '0 4px 20px rgba(0, 0, 0, 0.1)',
              },
            },
          },
          MuiListItemButton: {
            styleOverrides: {
              root: {
                '&:hover': {
                  background: mode === 'dark'
                    ? 'rgba(255,255,255,0.05)'
                    : 'rgba(0,0,0,0.05)',
                  backdropFilter: 'blur(10px)',
                },
              },
            },
          },
          MuiListItemIcon: {
            styleOverrides: {
              root: {
                color: mode === 'dark' ? '#E3E3E3' : '#4B4453',
              },
            },
          },
          MuiListItemText: {
            styleOverrides: {
              primary: {
                color: mode === 'dark' ? '#E3E3E3' : '#4B4453',
                fontWeight: 500,
              },
            },
          },
        },
      }),
    [mode]
  );

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleThemeToggle = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    localStorage.setItem("theme-mode", newMode);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  const menuItems = [
    {
      text: 'Home',
      icon: <FaBook />,
      path: '/'
    },
    {
      text: 'Blogs',
      icon: <FaPencilAlt />,
      path: '/blogs'
    },
    {
      text: 'Create Blog',
      icon: <MdOutlinePostAdd />,
      path: '/post-blog'
    },
    {
      text: 'Comments',
      icon: <CommentIcon />,
      path: '/comments'
    },
    {
      text: 'Profile',
      icon: <FaUser />,
      path: '/profile'
    }
  ];

  return (
    <ThemeProvider theme={theme}>
      <Box 
        sx={{ 
          display: 'flex',
          background: mode === 'dark'
            ? 'linear-gradient(135deg, #1A1B1E 0%, #2D2D34 100%)'
            : 'linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%)',
          minHeight: '100vh',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: mode === 'dark'
              ? 'radial-gradient(circle at 20% 30%, rgba(132, 94, 194, 0.05), transparent 40%)'
              : 'radial-gradient(circle at 20% 30%, rgba(75, 68, 83, 0.05), transparent 40%)',
            pointerEvents: 'none',
          }
        }}
      >
        <CssBaseline />
        <AppBar position="fixed" open={open}>
          <Toolbar>
            <IconButton
              color="inherit"
              onClick={handleDrawerOpen}
              edge="start"
              sx={{
                marginRight: 5,
                ...(open && { display: 'none' }),
                '&:hover': {
                  background: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{
                flexGrow: 1,
                background: 'linear-gradient(45deg, #fff 30%, #f0f0f0 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 700,
              }}
            >
              BlogVerse
            </Typography>
            <IconButton 
              onClick={handleThemeToggle}
              sx={{
                ml: 1,
                '&:hover': {
                  background: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              {theme.palette.mode === 'dark' ? (
                <Brightness7Icon sx={{ color: '#fff' }} />
              ) : (
                <Brightness4Icon sx={{ color: '#fff' }} />
              )}
            </IconButton>
            {user && (
              <IconButton
                onClick={handleLogout}
                sx={{
                  ml: 2,
                  '&:hover': {
                    background: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                <MdLogout color="#fff" />
              </IconButton>
            )}
          </Toolbar>
        </AppBar>
        <Drawer variant="permanent" open={open}>
          <DrawerHeader>
            <IconButton
              onClick={handleDrawerClose}
              sx={{
                color: '#fff',
                '&:hover': {
                  background: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              {theme.direction === 'rtl' ? (
                <ChevronRightIcon />
              ) : (
                <ChevronLeftIcon />
              )}
            </IconButton>
          </DrawerHeader>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? 'initial' : 'center',
                    px: 2.5,
                    '& .MuiListItemIcon-root': {
                      fontSize: '1.2rem',
                    },
                    '&:hover': {
                      background: 'rgba(255,255,255,0.08)',
                      '& .MuiListItemIcon-root': {
                        transform: 'scale(1.1) rotate(5deg)',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : 'auto',
                      justifyContent: 'center',
                      color: '#fff',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    sx={{ 
                      opacity: open ? 1 : 0,
                      color: '#fff',
                    }} 
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default Home;
