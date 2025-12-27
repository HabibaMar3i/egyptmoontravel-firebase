import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaTiktok, FaMobileAlt, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import QRCode from "../../assets/images/qr.png"; // Replace with the actual path to your QR code image

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-screen-xl mx-auto p-6 lg:py-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo & QR Code */}
          <div className="flex flex-col items-center space-y-4">
            <Link to="/" className="flex flex-col items-center space-y-2">
              <span className="text-2xl font-semibold whitespace-nowrap text-white">
                Egypt Moon Travel
              </span>
              <span>info@egyptmoontravel.com</span>            </Link>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center justify-center">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-400">Location</h2>
            <span className="text-lg text-gray-200 font-medium">Cairo, Egypt</span>
          </div>

          {/* Social Media Icons */}
          <div className="flex flex-col items-center">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-400">Follow Us</h2>
            <div className="flex space-x-4">
              <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition">
                <FaFacebook size={24} />
              </Link>
              <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition">
                <FaTwitter size={24} />
              </Link>
              <Link to="https://www.instagram.com/egyptmoontravel/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition">
                <FaInstagram size={24} />
              </Link>
              <Link to="https://www.tiktok.com/@egyptmoontravel0?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition">
                <FaTiktok size={24} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <hr className="my-6 border-gray-700" />
        <div className="text-center text-sm">
          © 2025 <Link to="/" className="hover:underline">Egypt Moon Travel</Link>. All Rights Reserved. Powered by{' '}
          <Link to="https://www.linkedin.com/in/habibahassanmarei/" target="_blank" rel="noopener noreferrer" className="underline">
            Habiba Marei
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;