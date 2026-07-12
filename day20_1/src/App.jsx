import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MyContextProvider } from './context/MyContext.jsx';
import Navigation from './navigation/Navigation.jsx';
import Home from './pages/Home.jsx';
import Profile from './pages/Profile.jsx';
import Login from './pages/Login.jsx';

export default function App() {
    return (
        <MyContextProvider>
            <Router>
                <Navigation />
                <hr />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </Router>
        </MyContextProvider>
    );
}