import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services"; // Create these basic components
import AboutUs from "./pages/About";
import Media from "./pages/Media";
import Login from "./pages/Login";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/about_us" element={<AboutUs />} />
      <Route path="/media" element={<Media />} />
      <Route path="/login" element={<Login />} />
      
    </Routes>
  );
}