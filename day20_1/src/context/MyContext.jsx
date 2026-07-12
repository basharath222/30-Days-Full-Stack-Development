import React, { createContext, useContext, useState } from 'react';

const MyContext = createContext();

export function MyContextProvider({ children }) {
    const [user, setUser] = useState({ isLoggedIn: false, username: '' });

    const login = (username) => setUser({ isLoggedIn: true, username });
    const logout = () => setUser({ isLoggedIn: false, username: '' });

    return (
        <MyContext.Provider value={{ user, login, logout }}>
            {children}
        </MyContext.Provider>
    );
}

// Custom hook for clean imports
export const useMyContext = () => useContext(MyContext);