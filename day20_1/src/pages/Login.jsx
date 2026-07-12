import React, { useState, useRef, useEffect } from 'react';
import { useMyContext } from '../context/MyContext';

export default function Login() {
    const { login } = useMyContext();
    
    // 1. useState: Controls the form dynamic text input updates
    const [typedName, setTypedName] = useState('');
    
    // 2. useRef: Holds a direct pointer to the actual HTML input element
    const inputFocusRef = useRef(null);

    // 3. useEffect: Automatically places cursor in input when page opens
    useEffect(() => {
        inputFocusRef.current.focus();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (typedName.trim() === '') return alert("Please enter a username!");
        
        login(typedName); // Logs user into global context
        alert(`Logged in successfully as ${typedName}!`);
        setTypedName(''); // Reset field
    };

    return (
        <div>
            <h1>Login Screen</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Enter Username"
                    ref={inputFocusRef} // Giving our ref pointing control to this box
                    value={typedName} 
                    onChange={(e) => setTypedName(e.target.value)} 
                />
                <button type="submit" style={{ marginLeft: '10px' }}>Sign In</button>
            </form>
        </div>
    );
}