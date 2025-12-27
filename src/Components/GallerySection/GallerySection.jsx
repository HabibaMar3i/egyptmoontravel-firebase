import React, { useEffect } from 'react';

export default function GallerySection() {
    // Preload images to ensure they are cached before rendering
    useEffect(() => {
        const preloadImages = [
            'https://i.imgur.com/jU15JwM.jpeg',
            'https://i.imgur.com/r3ZBjhB.jpeg',
            'https://i.imgur.com/16EpTBu.jpeg',
            'https://i.imgur.com/5jWfB6p.jpeg',
            'https://i.imgur.com/tqgh6c6.jpeg',
            'https://i.imgur.com/7qgZUWO.jpeg'
        ];

        preloadImages.forEach((src) => {
            const image = new Image();
            image.src = src;
        });
    }, []);

    return (
        <div className="my-10 p-12">
            <h2 data-aos="zoom-in" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
                Our Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <img
                    src="https://i.imgur.com/jU15JwM.jpeg"
                    alt="Gallery Image 1"
                    className="w-full h-auto object-cover"
                />
                <img
                    src="https://i.imgur.com/r3ZBjhB.jpeg"
                    alt="Gallery Image 2"
                    className="w-full h-auto object-cover"
                />
                <img
                    src="https://i.imgur.com/16EpTBu.jpeg"
                    alt="Gallery Image 3"
                    className="w-full h-auto object-cover"
                />
                <img
                    src="https://i.imgur.com/5jWfB6p.jpeg"
                    alt="Gallery Image 4"
                    className="w-full h-auto object-cover"
                />
                <img

                    src="https://i.imgur.com/tqgh6c6.jpeg"
                    alt="Gallery Image 5"
                    className="w-full h-auto object-cover"
                />
                <img
                    src="https://i.imgur.com/7qgZUWO.jpeg"
                    alt="Gallery Image 6"
                    className="w-full h-auto object-cover"
                />
            </div>
        </div>
    );
}
