import React, { useEffect } from 'react';

export default function HeroSection() {
    // Preload image to ensure it's cached before rendering
    useEffect(() => {
        const heroImage = new Image();
        heroImage.src = 'https://i.imgur.com/hgJBWse.jpeg'; 
    }, []);

    return (
        <div className="relative h-screen flex items-center justify-center bg-gray-800 text-white">
            {/* Background Image */}
            <img
                src="https://i.imgur.com/hgJBWse.jpeg" 
                alt="Hero Background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>

            {/* Hero Text */}
            <div className="relative z-10 text-center px-4" data-aos="fade-up">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 text-amber-500">
                    Welcome to Egypt Moon Travel
                </h1>
                <p className="text-lg md:text-xl">
                    Discover the beauty, history, and mystery of ancient Egypt like never before.
                </p>
            </div>
        </div>
    );
}
