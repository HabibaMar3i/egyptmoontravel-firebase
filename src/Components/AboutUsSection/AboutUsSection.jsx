import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AboutUsSection() {
  const navigate = useNavigate();

  const handleExploreMore = () => {
    navigate('/aboutus'); // Navigates to the About Us page
  };

  return (
    <div className="bg-gray-100 py-16 px-4">
      <div className="max-w-screen-lg mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-aos="fade-down">
          About Egypt Moon Travel
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-lg md:text-xl mb-8" data-aos="fade-left">
          At Egypt Moon Travel, we bring you closer to the wonders of ancient Egypt. Explore
          breathtaking landmarks, uncover hidden histories, and embark on unforgettable
          adventures that blend culture and beauty seamlessly.
        </p>

        {/* Explore More Button */}
        <button
          onClick={handleExploreMore}
          data-aos="zoom-in"
          className="px-6 py-3 bg-amber-500 text-white text-lg font-semibold rounded hover:bg-amber-600 transition duration-300"
        >
          Explore More
        </button>
      </div>
    </div>
  );
}
