import React from 'react';
import { useMyContext } from '../context/MyContext';

export default function Profile() {
    const { user } = useMyContext();

    if (!user.isLoggedIn) {
        return (
            <div>
                <h1>Profile</h1>
                <p style={{ color: 'red' }}>⚠️ Access Denied. Please log in to view your profile dashboard.</p>
            </div>
        );
    }

    return (
        <div>
            <h1>Welcome Back, {user.username}!</h1>
            <p>This is your personal secure space. Everything is flowing smoothly today.</p>
        </div>
    );
}