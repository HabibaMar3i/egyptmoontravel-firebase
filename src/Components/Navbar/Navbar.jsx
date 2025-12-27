import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../config/firebase.js';
import { signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function Navbar() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false); // State for admin dropdown

  // Function to toggle the mobile menu visibility
  const toggleMobileMenu = () => {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
      menu.classList.toggle('hidden');
    }
  };

  // Function to handle logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error logging out: ', error);
    }
  };

  // Function to toggle admin dropdown
  const toggleAdminMenu = () => {
    setIsAdminMenuOpen(!isAdminMenuOpen);
  };

  // Function to render admin dropdown menu
  const renderAdminDropdown = () => {
    if (user && (user.email === 'egyptmoontravel25@gmail.com' || user.email === 'habibaorgami@gmail.com')) {
      return (
        <div className="relative">
          <button
            onClick={toggleAdminMenu}
            className="flex items-center hover:text-amber-400 focus:outline-none"
          >
            Admin
            <svg
              className={`w-4 h-4 ml-2 transition-transform ${isAdminMenuOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {/* Dropdown Menu */}
          {isAdminMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg">
              <Link
                to="/admin/homepage"
                className="block px-4 py-2 text-white hover:bg-gray-700"
                onClick={() => setIsAdminMenuOpen(false)}
              >
                Admin Home
              </Link>
              <Link
                to="/admin/chat"
                className="block px-4 py-2 text-white hover:bg-gray-700"
                onClick={() => setIsAdminMenuOpen(false)}
              >
                Admin Chat
              </Link>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  // Function to render authentication buttons
  const renderAuthButtons = () => {
    if (user) {
      return (
        <button
          onClick={handleLogout}
          className="bg-amber-500 hover:bg-amber-400 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Logout
        </button>
      );
    } else {
      return (
        <Link
          to="/login"
          className="bg-amber-500 hover:bg-amber-400 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Sign In
        </Link>
      );
    }
  };

  return (
    <nav className="bg-gray-900 text-white py-4 px-4">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/home" className="text-3xl font-semibold">
          Egypt Moon Travel
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/home" className="hover:text-amber-400">
            Home
          </Link>
          <Link to="/aboutus" className="hover:text-amber-400">
            About Us
          </Link>
          <Link to="/ourservices" className="hover:text-amber-400">
            Our Services
          </Link>
          <Link to="/ourprograms" className="hover:text-amber-400">
            Our Programs
          </Link>
          <Link to="/ourprocess" className="hover:text-amber-400">
            Our Process
          </Link>
          <Link to="/contactus" className="hover:text-amber-400">
            Contact Us
          </Link>
          <Link to="/gallery" className="hover:text-amber-400">
            Gallery
          </Link>
          <Link to="/faqs" className="hover:text-amber-400">
            FAQs
          </Link>
          {/* Add Book Zoom Button */}
          <Link to="/zoombooking" className="bg-amber-500 hover:bg-amber-400 text-white font-bold py-2 px-4 rounded">
            Book Zoom
          </Link>
          {renderAdminDropdown()}
          {renderAuthButtons()}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="mobile-menu"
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
      <div className="md:hidden hidden transition-all duration-300 ease-in-out" id="mobile-menu">
        <div className="space-y-4 text-center py-4">
          <Link to="/home" className="block py-2 text-white hover:text-amber-400">
            Home
          </Link>
          <Link to="/aboutus" className="block py-2 text-white hover:text-amber-400">
            About Us
          </Link>
          <Link to="/ourservices" className="block py-2 text-white hover:text-amber-400">
            Our Services
          </Link>
          <Link to="/ourprograms" className="block py-2 text-white hover:text-amber-400">
            Our Programs
          </Link>
          <Link to="/ourprocess" className="block py-2 text-white hover:text-amber-400">
            Our Process
          </Link>
          <Link to="/contactus" className="block py-2 text-white hover:text-amber-400">
            Contact Us
          </Link>
          <Link to="/gallery" className="block py-2 text-white hover:text-amber-400">
            Gallery
          </Link>
          <Link to="/faqs" className="block py-2 text-white hover:text-amber-400">
            FAQs
          </Link>
          {/* Add Book Zoom Button */}
          <Link to="/zoom-booking" className="block py-2 text-white hover:text-amber-400">
            Book Zoom
          </Link>
          {user && (user.email === 'egyptmoontravel25@gmail.com' || user.email === 'habibaorgami@gmail.com') && (
            <>
              <Link to="/admin/homepage" className="block py-2 text-white hover:text-amber-400">
                Admin Home
              </Link>
              <Link to="/admin/chat" className="block py-2 text-white hover:text-amber-400">
                Admin Chat
              </Link>
            </>
          )}
          {renderAuthButtons()}
        </div>
      </div>
    </nav>
  );
}