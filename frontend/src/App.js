import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home/Home';
import SignUpPage from './Components/Pages/SignUpPage';
import LoginPage from './Components/Pages/Login';
import Profile from './Components/Pages/Profile';
import Blog from './Components/Pages/Blog';
import PostBlog from './Components/Pages/PostBlog';
import ErrorPage from './Components/Pages/ErrorPage';
import HomePage from './Components/Pages/HomePage';
import CreatorComments from './Components/Pages/CreatorComments';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<HomePage />} />
          <Route path="blogs" element={<Blog />} />
          <Route path="post-blog" element={<PostBlog />} />
          <Route path="edit-blog/:id" element={<PostBlog />} />
          <Route path="profile" element={<Profile />} />
          <Route path="comments" element={<CreatorComments />} />
        </Route>
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Router>
  );
}

export default App;
