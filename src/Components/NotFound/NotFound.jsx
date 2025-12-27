import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    const [imageLoaded, setImageLoaded] = useState(false);

    // Preloader for background image
    useEffect(() => {
        const img = new Image();
        img.src = 'https://i.imgur.com/TvcjAQ1.jpeg'; // Add your image path here
        img.onload = () => setImageLoaded(true); // Set image loaded state once the image is loaded
    }, []);

    return (
        <section
            className={`min-h-screen flex items-center justify-center bg-cover bg-center ${imageLoaded ? '' : 'bg-gray-800'} `}
            style={{
                backgroundImage: imageLoaded ? "url('https://i.imgur.com/TvcjAQ1.jpeg')" : 'none', // Add your image path here
            }}
        >
            {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
                    <div className="w-16 h-16 border-t-4 border-b-4 border-amber-500 border-solid rounded-full animate-spin"></div>
                </div>
            )}
            <div className="text-center text-gray-200 bg-black opacity-90 p-10 md:p-16 bg-opacity-70 rounded-xl shadow-lg max-w-lg mx-auto">
                <h1 className="text-6xl font-bold mb-6">404</h1>
                <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
                <p className="text-xl mb-8">
                    Oops! The page you're looking for might have been moved, deleted, or simply doesn't exist.
                </p>
                <div className="flex justify-center items-center">
                    <button className="bg-amber-500 hover:bg-amber-500 text-gray-800 text-lg font-semibold py-2 px-6 rounded-lg shadow-md transform transition duration-300 hover:scale-105">
                        <Link>                        Go Back Home
                        </Link>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default NotFound;

