import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  // Function to toggle the mobile menu visibility
  const toggleMobileMenu = () => {
    const menu = document.getElementById("navbar-default");
    if (menu) {
      menu.classList.toggle("hidden");
    }
  };

  return (
    <nav className="bg-gray-800 text-white py-4 px-4">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/home" className="text-3xl font-semibold">Egypt Moon Travel</Link>

        {/* Desktop Menu */}
        <div className="space-x-6 hidden md:flex">
          <Link to="/home" className="hover:text-amber-400">Home</Link>
          <Link to="/aboutus" className="hover:text-amber-400">About Us</Link>
          <Link to="/ourservices" className="hover:text-amber-400">Our Services</Link>
          <Link to="/ourprocess" className="hover:text-amber-400">Our Process</Link>
          <Link to="/contactus" className="hover:text-amber-400">Contact Us</Link>
          <Link to="/gallery" className="hover:text-amber-400">Gallery</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden hidden" id="navbar-default">
        <div className="space-y-4 text-center">
          <Link to="/home" className="block py-2 text-white hover:text-amber-400">Home</Link>
          <Link to="/aboutus" className="block py-2 text-white hover:text-amber-400">About Us</Link>
          <Link to="/ourservices" className="block py-2 text-white hover:text-amber-400">Our Services</Link>
          <Link to="/ourprocess" className="block py-2 text-white hover:text-amber-400">Our Process</Link>
          <Link to="/contactus" className="block py-2 text-white hover:text-amber-400">Contact Us</Link>
          <Link to="/gallery" className="block py-2 text-white hover:text-amber-400">Gallery</Link>
        </div>
      </div>
    </nav>
  );
}
