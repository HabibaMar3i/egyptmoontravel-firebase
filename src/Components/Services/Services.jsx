import React, { useEffect } from 'react';

const Services = () => {
    // Preload the background image
    useEffect(() => {
        const preloadImage = new Image();
        preloadImage.src = 'https://i.imgur.com/SxWWuNn.jpeg'; // replace with your background image URL
    }, []);

    return (
        <div>
            <div
                className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url('https://i.imgur.com/SxWWuNn.jpeg')` }}
            >
                <h1 className="text-4xl font-bold text-white z-10" data-aos="fade-up">Our Services</h1>
            </div>

            <section className="py-20 px-6 md:px-16 bg-gray-100">
                <div className="max-w-6xl mx-auto mb-12 text-center">
                    <p className="text-xl text-gray-800 mb-12 leading-relaxed" data-aos="fade-up">Choosing a bespoke, unique Egyptian provider offers a personalized and authentic travel experience. Here are 10 compelling reasons why traveling with us is your best choice for an unforgettable journey in Egypt.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                        {/* Zoom Call Service */}
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-video"></i> {/* Zoom icon */}
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Zoom Call</h3>
                            <p className="text-gray-600">We’ll schedule a call to discuss your needs. If you’re uncertain about your preferences, we’re happy to offer suggestions tailored to your interests and budget.</p>
                        </div>

                        {/* Existing Services */}
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Local Expertise</h3>
                            <p className="text-gray-600">We offer insider knowledge that only locals can provide, ensuring an enriching, immersive experience in Egypt’s history, culture, and hidden gems.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-cogs"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Customized Itineraries</h3>
                            <p className="text-gray-600">Tailor your trip to your interests, whether you're into archaeology, gastronomy, or adventure. We create bespoke journeys designed around your passions.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-gift"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Exclusive Experiences</h3>
                            <p className="text-gray-600">Enjoy access to private tours of temples, artisan meetings, and dining experiences in historic settings that are not open to the general public.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-users"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Personalized Service</h3>
                            <p className="text-gray-600">From the moment you arrive, we take care of everything—from logistics and accommodations to transportation—ensuring a stress-free experience.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-mask"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Cultural Immersion</h3>
                            <p className="text-gray-600">Engage with local traditions, participate in ceremonies, and stay with local families, all while gaining a deep appreciation of Egypt’s cultural richness.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-hand-holding-heart"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Supporting Local Communities</h3>
                            <p className="text-gray-600">By traveling with us, you support local artisans, guides, and businesses, helping to sustain and preserve Egypt’s heritage and economy.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-shield-alt"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Safety and Security</h3>
                            <p className="text-gray-600">We prioritize your safety by keeping you informed of local conditions and adjusting your itinerary if necessary to ensure peace of mind during your journey.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-bed"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Authentic Accommodations</h3>
                            <p className="text-gray-600">Stay in accommodations that reflect the local culture—from boutique hotels in Cairo to luxury desert camps, each lodging option offers an authentic experience.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-chalkboard-teacher"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Expert Guidance</h3>
                            <p className="text-gray-600">Our Egyptologists and archaeologists provide insightful commentary, making Egypt’s history come alive while ensuring a personalized guide-to-guest ratio.</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl" data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom">
                            <div className="mb-6 text-amber-500 text-4xl">
                                <i className="fas fa-camera-retro"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-amber-500 mb-4">Memorable Experiences</h3>
                            <p className="text-gray-600">Your journey with us will be filled with unforgettable moments—from exploring ancient tombs to sharing meals with locals, creating memories that last a lifetime.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;