import React, { useState, useEffect } from 'react';

const VisionandMission = () => {
    const [isVisionImageLoaded, setVisionImageLoaded] = useState(false);
    const [isMissionImageLoaded, setMissionImageLoaded] = useState(false);

    const visionImageSrc = "https://i.imgur.com/fOEFAcd.jpeg";
    const missionImageSrc = "https://i.imgur.com/7r6NmVS.jpeg";

    useEffect(() => {
        const preloadImage = (src, callback) => {
            const img = new Image();
            img.src = src;
            img.onload = callback;
        };

        preloadImage(visionImageSrc, () => setVisionImageLoaded(true));
        preloadImage(missionImageSrc, () => setMissionImageLoaded(true));
    }, []);

    return (
        <div className="mt-16 sm:px-6 md:px-12 space-y-16 bg-gray-100 py-16 px-4">
            <h2 data-aos="zoom-in" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
                Vision and Mission
            </h2>
            {/* Our Vision Section */}
            <div className="flex flex-col md:flex-row items-center md:items-start" data-aos="zoom-in-left">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
                    <img
                        src={visionImageSrc}
                        alt="Our Vision"
                        className="w-full h-96 rounded-lg shadow-md object-cover object-center"
                    />

                </div>
                <div className="md:w-1/2">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Our Vision</h3>
                    <p className="text-gray-600">
                        “Welcome Home” is the first thing travelers hear from Hatem, Noha, and their team as they begin their
                        adventure in Egypt. From the moment you step off the plane, you are treated like royalty. A greeting
                        exclusively arranged for you.
                        <br />
                        <br />
                        This adventure is curated just for you. You will have a taste of a level of travel available only to a select
                        few. Hatem and Noha are renowned experts at offering access to sacred sites and unique Egyptian experiences,
                        opening doors to experiences that are off-limits to most travelers.
                        <br />
                        <br />
                        This journey will transform you, not just physically but spiritually, as you explore Egypt in a way few will
                        ever experience. It’s a journey of self-discovery and connection to a history that has lasted millennia.
                    </p>
                </div>
            </div>

            {/* Our Mission Section */}
            <div className="flex flex-col md:flex-row items-center md:items-start" data-aos="zoom-in-right">
                <div className="md:w-1/2">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h3>
                    <p className="text-gray-600">
                        Hatem and Noha’s mission is to ensure your safety, comfort, and happiness while unveiling the magic of
                        Egypt. They create a journey with VIP treatment, surprises, and experiences tailored just for you.
                        <br />
                        <br />
                        They open doors to sacred sites and ancient wonders, providing access to places that most tourists will
                        never see. Their mission is to create a journey that will not only fulfill your expectations but surpass
                        them, leaving you with memories of Egypt that you will cherish forever.
                        <br />
                        <br />
                        The magic of Egypt is waiting for you, and with Hatem and Noha, you’ll see it through a new, transformative
                        lens. You are not just a tourist — you are part of a global Egyptian family.
                    </p>
                </div>
                <div className="md:w-1/2 mb-6 md:mb-0 md:pl-8 mt-4">
                    <img
                        src={missionImageSrc}
                        alt="Our Mission"
                        className="w-full rounded-lg h-96 shadow-md object-cover object-center"
                    />

                </div>
            </div>
        </div>
    );
};

export default VisionandMission;
