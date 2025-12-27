import React, { useEffect } from "react";
import QRCode from "../../assets/images/qr.png";

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const preloadImage = new Image();
    preloadImage.src = "https://i.imgur.com/dAoOfjL.jpeg"; // Replace with your background image URL
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center py-16 px-4"
      style={{
        backgroundImage: "url('https://i.imgur.com/dAoOfjL.jpeg')",
      }}
    >
      <div className="bg-white/90 shadow-2xl rounded-3xl max-w-md w-full mx-auto p-8 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold mb-6 text-amber-500 drop-shadow text-center">Contact Us</h1>
        <a
          href="mailto:info@egyptmoontravel.com"
          className="text-lg font-semibold text-gray-800 bg-amber-100 px-8 py-4 rounded-full shadow hover:bg-amber-200 transition mb-10 text-center break-all"
        >
          info@egyptmoontravel.com
        </a>

      </div>
    </div>
  );
};

export default ContactUs;
