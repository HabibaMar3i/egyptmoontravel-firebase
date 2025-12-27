import React, { useState, useEffect } from 'react';

const OurProcess = () => {
    const [isImageLoaded, setIsImageLoaded] = useState(false);

    // Preloading the images
    const preloadImage = (src) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
            setIsImageLoaded(true); // Set state to true once the image is loaded
        };
    };

    useEffect(() => {
        // Preload images when the component mounts
        preloadImage("https://i.imgur.com/hQ64Vwg.jpeg");
        preloadImage("https://i.imgur.com/uLYzRxc.jpeg");
        preloadImage("https://i.imgur.com/HBkRNw6.jpeg");
    }, []);

    return (
        <div>
            <div
                className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url('https://i.imgur.com/hQ64Vwg.jpeg')` }}
            >
                <h1 className="text-4xl font-bold text-white z-10" data-aos="fade-up">Our Process</h1>
            </div>
            <section className="py-20 px-6 md:px-16">
                {/* Hero Section */}
                <div className="max-w-6xl mx-auto mb-12 text-center py-12 md:py-20 px-6 md:px-16 rounded-lg shadow-lg relative">
                    <img
                        src={isImageLoaded ? "https://i.imgur.com/uLYzRxc.jpeg" : ""}
                        alt="Work with Us"
                        className={`w-full h-full object-cover rounded-lg absolute inset-0 transition-opacity ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    />
                    <div className="relative z-10 bg-black bg-opacity-30 p-8" data-aos="flip-down">
                        <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                            Whether you’re a leader, influencer, coach, spiritual guide, academic, or simply someone with a fascination
                            for Egypt, you’ll find traveling with us an unforgettable experience. Hatem, Noha, and their dedicated team
                            will personally collaborate with you to curate an adventure uniquely designed for you.
                        </p>
                        <p className="text-xl text-gray-100 leading-relaxed">
                            You tell us about your group size (from individuals to families, couples, or large groups – we cater to all!),
                            preferred number of days, sites to explore, and the kind of experience you wish to have – academic, spiritual,
                            or a blend of both. Tell us if you prefer a high or low intensity journey. Whether you’re a bookworm or a party
                            animal, the more details you share, the better we can craft an experience that fits your budget and personal interests.
                        </p>
                    </div>
                </div>

                {/* What to Expect Section */}
                <h3 className="text-3xl font-bold text-amber-500 mb-8 text-center" data-aos="fade-up">What to Expect</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Left Column */}
                    <div className="bg-gray-100 shadow-lg rounded-lg p-8" data-aos="flip-left">
                        <ol className="list-decimal list-inside space-y-6 text-gray-600">
                            <li><strong>Reach Out:</strong> Contact us via Facebook Messenger, tell us about your group, interests, and expected budget.</li>
                            <li><strong>Zoom Call:</strong> We’ll schedule a call to discuss your needs. If you’re uncertain about your preferences, we’re happy to offer suggestions tailored to your interests and budget.</li>
                            <li><strong>Itinerary Design:</strong> We’ll design a personalized itinerary for you, detailing what’s possible within your budget, local advice, and suggestions for unique experiences like private visits to sacred sites.</li>
                            <li><strong>Custom Quote:</strong> A detailed custom quote will be provided, including your vision, what’s included, optional extras, and a payment plan.</li>
                            <li><strong>Support Material:</strong> If you need additional support to prepare your group for the journey, we can organize Zoom Q&A sessions or lectures to ensure your group is fully prepared.</li>
                        </ol>
                    </div>

                    {/* Right Column */}
                    <div className="bg-gray-100 shadow-lg rounded-lg p-8" data-aos="flip-right">
                        <ol className="list-decimal list-inside space-y-6 text-gray-600">
                            <li><strong>Admin Support:</strong> We assist with collecting passport copies for flight bookings, payment coordination, and internal logistics.</li>
                            <li><strong>Supplier Payments:</strong> We handle all payments to suppliers and can assist with tipping for staff during the journey.</li>
                            <li><strong>Last-Minute Changes:</strong> We are experienced in handling last-minute changes without disrupting the flow of your trip.</li>
                            <li><strong>Welcome to Egypt:</strong> Upon arrival, we greet you inside the airport with a custom sign, assist with visa and passport control, luggage collection, and hotel transfers. You’ll be treated like family from the moment you arrive.</li>
                            <li><strong>SIM Cards and Communication:</strong> We can assist with obtaining SIM cards upon request, and help set up a communication channel for your group via Messenger or another app to keep everyone informed.</li>
                        </ol>
                    </div>
                </div>

                {/* Final Touches Section */}
                <div className="max-w-6xl mx-auto mt-12 text-center py-12 md:py-16 px-6 md:px-16 rounded-lg shadow-lg relative">
                    <img
                        src={isImageLoaded ? "https://i.imgur.com/HBkRNw6.jpeg" : ""}
                        alt="Final Touches"
                        className={`w-full h-full object-cover rounded-lg absolute inset-0 transition-opacity ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    />
                    <div className="relative z-10 bg-black bg-opacity-30 p-8" data-aos="fade-down-right" >
                        <h3 className="text-3xl font-bold text-gray-50 mb-8">The Final Touches</h3>
                        <p className="text-xl text-gray-50 mb-8 leading-relaxed">
                            At the end of your journey, we ensure you receive all necessary departure details and assist with your return to Cairo airport. We’re with you every step of the way.
                        </p>
                        <p className="text-xl text-gray-50 leading-relaxed">
                            All you need to do is pack and enjoy the adventure of a lifetime! Hatem, Noha, and the team will handle the rest.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OurProcess;
