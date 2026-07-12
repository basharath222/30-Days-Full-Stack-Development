import React, { useEffect, useState } from 'react';

export default function Home() {
    const [news, setNews] = useState("Loading updates...");

    // Runs automatically on page mount
    useEffect(() => {
        const timer = setTimeout(() => {
            setNews("Welcome to ZenFlow! Your customized productivity metrics are ready.");
        }, 1000);

        return () => clearTimeout(timer); // Cleanup
    }, []);

    return (
        <div>
            <h1>Dashboard Home</h1>
            <p>{news}</p>
        </div>
    );
}