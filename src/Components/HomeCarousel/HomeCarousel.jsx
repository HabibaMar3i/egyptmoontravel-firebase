import React, { useEffect } from 'react';

export default function HomeCarousel() {
    // Preload images
    useEffect(() => {
        const preloadImages = [
            "https://i.imgur.com/hgJBWse.jpeg",
            "https://i.imgur.com/gOyHQNN.jpeg",
            "https://i.imgur.com/be22QQh.jpeg",
        ];

        preloadImages.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, []); // This runs only once when the component mounts

    return (
        <div>
            <div id="default-carousel" className="relative w-full" data-carousel="slide">
                {/* Carousel Container */}
                <div className="relative h-64 md:h-96 overflow-hidden">
                    {/* Slide 1 */}
                    <div className="hidden duration-700 ease-in-out" data-carousel-item>
                        <img
                            src="https://i.imgur.com/hgJBWse.jpeg"
                            className="absolute block w-full h-full object-cover"
                            alt="Giza Pyramids"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <div className="text-center text-white">
                                <h2 className="text-2xl md:text-4xl font-bold mb-2">The Majesty of the Pyramids</h2>
                                <p className="text-sm md:text-lg">
                                    Marvel at the timeless wonders of the Great Pyramids of Giza, an emblem of human ingenuity and endurance.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Slide 2 */}
                    <div className="hidden duration-700 ease-in-out" data-carousel-item>
                        <img
                            src="https://i.imgur.com/gOyHQNN.jpeg"
                            className="absolute block w-full h-full object-cover"
                            alt="Abu Simbel"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <div className="text-center text-white">
                                <h2 className="text-2xl md:text-4xl font-bold mb-2">The Grandeur of Abu Simbel</h2>
                                <p className="text-sm md:text-lg">
                                    Witness the monumental temples of Abu Simbel, a testament to Ramses II's legacy and architectural brilliance.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Slide 3 */}
                    <div className="hidden duration-700 ease-in-out" data-carousel-item>
                        <img
                            src="https://i.imgur.com/be22QQh.jpeg"
                            className="absolute block w-full h-full object-cover"
                            alt="Philae Temple"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <div className="text-center text-white">
                                <h2 className="text-2xl md:text-4xl font-bold mb-2">The Sacred Temple of Philae</h2>
                                <p className="text-sm md:text-lg">
                                    Discover the island of Philae, where the temple of Isis rises as a symbol of devotion and faith.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Indicators */}
                <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
                    <button
                        type="button"
                        className="w-3 h-3 rounded-full bg-gray-300"
                        aria-current="true"
                        aria-label="Slide 1"
                        data-carousel-slide-to="0"
                    ></button>
                    <button
                        type="button"
                        className="w-3 h-3 rounded-full bg-gray-300"
                        aria-current="false"
                        aria-label="Slide 2"
                        data-carousel-slide-to="1"
                    ></button>
                    <button
                        type="button"
                        className="w-3 h-3 rounded-full bg-gray-300"
                        aria-current="false"
                        aria-label="Slide 3"
                        data-carousel-slide-to="2"
                    ></button>
                </div>

                {/* Navigation Buttons */}
                <button
                    type="button"
                    className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                    data-carousel-prev
                >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50">
                        <svg
                            className="w-5 h-5 text-white"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 6 10"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 1L1 5l4 4"
                            />
                        </svg>
                        <span className="sr-only">Previous</span>
                    </span>
                </button>
                <button
                    type="button"
                    className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                    data-carousel-next
                >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50">
                        <svg
                            className="w-5 h-5 text-white"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 6 10"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M1 1l4 4-4 4"
                            />
                        </svg>
                        <span className="sr-only">Next</span>
                    </span>
                </button>
            </div>
        </div>
    );
}
