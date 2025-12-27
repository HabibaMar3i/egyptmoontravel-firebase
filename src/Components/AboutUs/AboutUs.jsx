import React, { useEffect } from 'react';
import WhoWeAre from '../WhoWeAre/WhoWeAre';
import OurStory from '../OurStory/OurStory';
import WhyUs from '../WhyUs/WhyUs';
import VisionandMission from '../VisionandMission/VisionandMission';

const AboutUs = () => {
    // Preload the background image
    useEffect(() => {
        const preloadImage = new Image();
        preloadImage.src = 'https://i.imgur.com/be22QQh.jpeg'; // replace with your background image URL
    }, []);

    return (
        <div>
            <div
                className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url('https://i.imgur.com/be22QQh.jpeg')` }}
            >
                <h1 className="text-4xl font-bold text-white z-10" data-aos="fade-up">About Us</h1>
            </div>
            <WhoWeAre />
            <OurStory />
            <WhyUs />
            <VisionandMission />
        </div>
    );
};

export default AboutUs;
