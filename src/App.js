import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/LoginPage/LoginPage';
import JobPage from './pages/JobPage/JobPage';
import AboutUs from './pages/AboutUs/AboutUs'; // Import trang AboutUs
import Contact from './pages/Contact/Contact';
import Detail from './pages/DetailPage/Detail';

function App() {
  return (
    <Router>
      <Routes>
        {/* Mặc định chuyển hướng về /Home */}
        <Route path="/" element={<Navigate to="/Home" />} />
        
        {/* Route cho trang chủ */}
        <Route path="/Home" element={<HomePage />} />
        
        {/* Route cho trang đăng nhập */}
        <Route path="/Login" element={<LoginPage />} />
        
        {/* Route cho trang Jobs */}
        <Route path="/Jobs" element={<JobPage />} />

        {/* Route cho trang About Us (Mới) */}
        <Route path="/About" element={<AboutUs />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Detail" element={<Detail />} />
      </Routes>
    </Router>
  );
}

export default App;