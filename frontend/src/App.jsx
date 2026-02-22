import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import AboutAcademy from '@pages/About Academy';
import Courses from '@pages/Courses';
import CourseDetail from '@pages/Course Detail';
import Schedule from '@pages/Schedule';
import Coaches from '@pages/Coaches';
import Tournaments from '@pages/Tournaments';
import News from '@pages/News';
import ArticleDetail from '@pages/Article Detail';
import Contact from '@pages/Contact';
import Login from '@pages/Login';
import StudentDashboard from '@pages/Student Dashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutAcademy />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/courses/:id" element={<CourseDetail />} />
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/coaches" element={<Coaches />} />
      <Route path="/tournaments" element={<Tournaments />} />
      <Route path="/news" element={<News />} />
      <Route path="/news/:id" element={<ArticleDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<StudentDashboard />} />
    </Routes>
  );
}