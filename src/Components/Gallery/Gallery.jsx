import React, { useEffect, useState, useCallback, useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const sliderRef = useRef(null); // Ref for the slider

  // Define the images array here
  const images = [
    { "original": "https://imgur.com/a7YUGx4.jpeg", "description": "Image 1" },
    { "original": "https://i.imgur.com/7MTKkIn.jpeg", "description": "Image 2" },
    { "original": "https://imgur.com/yURkuyf.jpeg", "description": "Image 3" },
    { "original": "https://imgur.com/K8EHB0o.jpeg", "description": "Image 4" },
    { "original": "https://imgur.com/elbBVHp.jpeg", "description": "Image 5" },
    { "original": "https://i.imgur.com/FiELV28.jpeg", "description": "Image 6" },
    { "original": "https://i.imgur.com/NxuOJER.jpeg", "description": "Image 7" },
    { "original": "https://i.imgur.com/AO4qpgB.jpeg", "description": "Image 8" },
    { "original": "https://i.imgur.com/t5ppNVK.jpeg", "description": "Image 9" },
    { "original": "https://imgur.com/TLESezR.jpeg", "description": "Image 10" },
    { "original": "https://imgur.com/YSzpgzY.jpeg", "description": "Image 11" },
    { "original": "https://i.imgur.com/YVjYy6a.jpeg", "description": "Image 12" },
    { "original": "https://imgur.com/LiybgjQ.jpeg", "description": "Image 13" },
    { "original": "https://imgur.com/U06ND5S.jpeg", "description": "Image 14" },
    { "original": "https://imgur.com/4YIG8cP.jpeg", "description": "Image 15" },
    { "original": "https://imgur.com/vHwSp95.jpeg", "description": "Image 16" },
    { "original": "https://imgur.com/FQnVC7U.jpeg", "description": "Image 17" },
    { "original": "https://imgur.com/TfgCiiM.jpeg", "description": "Image 18" },
    { "original": "https://imgur.com/nIo0AQI.jpeg", "description": "Image 19" },
    { "original": "https://i.imgur.com/8c75olb.jpeg", "description": "Image 20" },
    { "original": "https://i.imgur.com/NzhUE6a.jpeg", "description": "Image 21" },
    { "original": "https://imgur.com/yF8q0wB.jpeg", "description": "Image 22" },
    { "original": "https://i.imgur.com/HxhWTRq.jpeg", "description": "Image 23" },
    { "original": "https://imgur.com/j2t99sG.jpeg", "description": "Image 24" },
    { "original": "https://i.imgur.com/1fYbkxE.jpeg", "description": "Image 25" },
    { "original": "https://i.imgur.com/waTacR7.jpeg", "description": "Image 26" },
    { "original": "https://i.imgur.com/AtxaOLJ.jpeg", "description": "Image 27" },
    { "original": "https://imgur.com/9yViu8d.jpeg", "description": "Image 28" },
    { "original": "https://imgur.com/KBtjMpR.jpeg", "description": "Image 29" },
    { "original": "https://i.imgur.com/1aA7dnG.jpeg", "description": "Image 30" }
  ];

  // Preload images
  useEffect(() => {
    const preloadImages = images.map((image) => {
      const img = new Image();
      img.src = image.original;
      return img;
    });

    // Wait for all images to load
    Promise.all(preloadImages.map((img) => new Promise((resolve) => (img.onload = resolve))))
      .then(() => setIsLoading(false))
      .catch((err) => console.error('Error preloading images:', err));

    // Initialize AOS
    AOS.init({ duration: 1000, easing: 'ease-in-out', once: true });
  }, [images]);

  // Carousel settings
  const carouselSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // Open modal with selected image
  const openModal = useCallback((image) => {
    setSelectedImage(image);
  }, []);

  // Close modal
  const closeModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  // Close modal if clicked outside the image
  const handleOverlayClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  }, [closeModal]);

  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section with Background Image */}
      <div
        className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url('https://i.imgur.com/IrPJeQ4.jpeg')` }}
      >
        <h1 className="text-4xl font-bold text-white z-10" data-aos="fade-up">
          Our Gallery
        </h1>
      </div>

      {/* Gallery Carousel */}
      <div className="container mx-auto py-16 px-4 relative">
        {/* External Previous Arrow */}
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="absolute left-0 z-10 cursor-pointer bg-gray-900/50 hover:bg-gray-900/70 p-4 rounded-full transform -translate-y-1/2 top-1/2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* External Next Arrow */}
        <button
          onClick={() => sliderRef.current.slickNext()}
          className="absolute right-0 z-10 cursor-pointer bg-gray-900/50 hover:bg-gray-900/70 p-4 rounded-full transform -translate-y-1/2 top-1/2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-16 h-16 border-t-4 border-b-4 border-amber-500 border-solid rounded-full animate-spin"></div>
          </div>
        ) : (
          <Slider ref={sliderRef} {...carouselSettings}>
            {images.map((image, index) => (
              <div
                key={index}
                className="px-2 focus:outline-none"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <div
                  className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
                  onClick={() => openModal(image)}
                >
                  <div className="relative w-full h-64 overflow-hidden rounded-lg">
                    <img
                      src={image.original}
                      alt={image.description}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                      loading="lazy" // Lazy load images
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        )}
      </div>

      {/* Modal for Enlarged Image */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
          onClick={handleOverlayClick}
        >
          <div className="relative max-w-4xl">
            <button
              onClick={closeModal}
              className="absolute top-0 right-0 p-4 text-white text-3xl"
            >
              &times;
            </button>
            <img
              src={selectedImage.original}
              alt={selectedImage.description}
              className="max-w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(Gallery);