import React, { useEffect } from 'react';

const WhoWeAre = () => {
    // Preload the background image
    useEffect(() => {
        const preloadImage = new Image();
        preloadImage.src = 'https://i.imgur.com/CPxjWX0.jpeg'; 
        preloadImage.src = 'https://i.imgur.com/zGIMWpR.jpeg'; 
    }, []);

    return (
        <div className="my-12 px-8">
            {/* Section with text and images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {/* Left Image */}
                <div className="flex justify-center items-center bg-gray-200 rounded-lg">
                    <img
                        src="https://i.imgur.com/CPxjWX0.jpeg" 
                        alt="Left Image"
                        className="object-cover w-full h-[500px] rounded-lg"
                    />
                </div>

                {/* Text Content in the Center */}
                <div className="text-center md:text-left px-4">
                    <h2 className="text-3xl font-bold text-amber-500 mb-6" data-aos="zoom-out-right">Who We Are</h2>

                    <p className="text-lg text-gray-700 mb-4" data-aos="zoom-out-right">
                        Welcome to Egypt Moon Travel! We are more than just a travel company — we are your family in Egypt. Led
                        by the husband-and-wife team of Hatem and Noha Aly, we bring over 30 years of experience in curating
                        unforgettable journeys across the timeless landscapes of Egypt.
                    </p>

                    <p className="text-lg text-gray-700 mb-4" data-aos="zoom-out-right">
                        Our mission is simple: to create experiences that go beyond the ordinary, offering you a glimpse into
                        the heart and soul of this ancient land. With us, no two trips are the same. Each journey is as unique
                        as you are, tailored to your preferences, interests, and dreams.
                    </p>
                </div>

                {/* Right Image */}
                <div className="flex justify-center items-center bg-gray-200 rounded-lg">
                    <img
                        src="https://i.imgur.com/zGIMWpR.jpeg"
                        alt="Right Image"
                        className="object-cover w-full h-[500px] rounded-lg"
                    />
                </div>
            </div>
        </div>
    );
};

export default WhoWeAre;
