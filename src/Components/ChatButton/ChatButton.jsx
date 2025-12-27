import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ChatButton = () => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for dropdown visibility

  const handleInternalChat = () => {
    navigate('/userchat'); // Navigate to the internal chat page
    setIsDropdownOpen(false); // Close the dropdown
  };

  const handleWhatsAppChat = () => {
    window.open('https://wa.me/201000440966', '_blank'); // Open WhatsApp in a new tab
    setIsDropdownOpen(false); // Close the dropdown
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Main Chat Button */}
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)} // Toggle dropdown
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 flex items-center space-x-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <span className="hidden sm:inline">Chat with Us</span>
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute bottom-16 right-0 w-48 bg-white rounded-lg shadow-lg">
          <button
            onClick={handleInternalChat}
            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-t-lg transition-all duration-200"
          >
            Chat Internally
          </button>
          <button
            onClick={handleWhatsAppChat}
            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-b-lg transition-all duration-200"
          >
            Chat on WhatsApp
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatButton;