import React, { useEffect, useState } from 'react';

const OurStory = () => {
    const [backgroundImage, setBackgroundImage] = useState(null);

    useEffect(() => {
        const image = new Image();
        image.src = 'https://i.imgur.com/Tazx64f.jpeg'; // Replace with your actual image URL
        image.onload = () => setBackgroundImage(image.src);
    }, []);

    return (
        <div
            className="my-16 py-16 px-4 sm:px-6 md:px-12 bg-cover bg-center bg-gray-100"
            style={{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none' }}
        >
            {/* Overlay for better text readability */}
            <div className="bg-black bg-opacity-50 py-16 px-4 sm:px-6 md:px-12 rounded-lg">
                {/* Header */}
                <h2 data-aos="zoom-in" className="text-3xl md:text-4xl font-bold text-amber-500 mb-4 text-center">
                    Hatem and Noha's Story
                </h2>

                {/* Our Story Text */}
                <div className="max-w-3xl mx-auto" data-aos="fade-up-left">
                    <p className="text-lg text-gray-200 mb-6">
                        Hatem and Noha Aly, a couple with a shared passion for travel and heritage, have been married for over 25 years. Their journey together has led them to combine their expertise to create extraordinary experiences in Egypt, where every trip is more than just a visit—it's a personalized adventure.
                    </p>
                    <p className="text-lg text-gray-200 mb-6">
                        A visionary with decades of experience guiding travelers through Egypt, Hatem believes, “Egypt needs to be explored through the heart, not just the eyes.” His passion for Egypt and its timeless culture ensures that every journey is unforgettable, offering a perspective that transcends the ordinary.
                    </p>
                    <p className="text-lg text-gray-200 mb-6">
                        An accomplished Egyptologist fluent in Arabic, English, and French, Noha brings her deep expertise and love for history to every experience. With a welcoming spirit, she makes each visitor feel like part of their extended family, offering a unique opportunity to explore Egypt’s heritage from a personal and intimate perspective.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OurStory;
