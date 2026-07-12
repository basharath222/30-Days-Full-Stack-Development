import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useMyContext } from '../context/MyContext';

export default function Navigation() {
    const location = useLocation(); // Grabs the current URL path
    const { user, logout } = useMyContext(); // Grabs global login state

    // Helper style function to highlight active tab
    const getStyle = (path) => {
        return location.pathname === path ? { fontWeight: 'bold', color: 'blue' } : {};
    };

    return (
        <nav>
            <ul style={{ display: 'flex', gap: '15px', listStyle: 'none', padding: 0 }}>
                <li><Link to="/" style={getStyle('/')}>Home</Link></li>
                <li><Link to="/profile" style={getStyle('/profile')}>Profile</Link></li>
                {!user.isLoggedIn ? (
                    <li><Link to="/login" style={getStyle('/login')}>Login</Link></li>
                ) : (
                    <li><button onClick={logout}>Logout ({user.username})</button></li>
                )}
            </ul>
        </nav>
    );
}