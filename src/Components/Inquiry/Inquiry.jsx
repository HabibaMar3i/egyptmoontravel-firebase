import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { db } from '../../config/firebase.js';
import { collection, addDoc } from 'firebase/firestore';

export default function Inquiry() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [bgImageLoaded, setBgImageLoaded] = useState(false); // State for background image loading

  // Preload the background image
  useEffect(() => {
    const img = new Image();
    img.src = 'https://i.imgur.com/0d6dNW5.jpeg'; // Replace with your image URL
    img.onload = () => setBgImageLoaded(true);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const webAppUrl =
      'https://script.google.com/macros/s/AKfycbzxx-KvlpxfD7RKssX75p-UAqXAFE7hnVRkfk2n35YiMUIdLCcDQEVA714V_h-NZpyd/exec';

    try {
      // Send to Google App Script
      await fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, message }),
      });

      // Save to Firebase Firestore
      await addDoc(collection(db, 'inquiries'), {
        name,
        email,
        phone,
        message,
        timestamp: new Date(),
      });

      toast.success('Message sent successfully!');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (error) {
      console.error('Error handling inquiry: ', error);
      toast.error('Failed to send message');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        backgroundImage: bgImageLoaded ? "url('https://i.imgur.com/0d6dNW5.jpeg')" : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Toaster position="top-right" />
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl max-w-3xl w-full overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-gray-500 to-gray-600 p-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Get in Touch</h1>
          <p className="text-white/90 text-lg">
            Have a question or just want to say hi? Fill out the form below, and we’ll get back to you as soon as possible!
          </p>
        </div>

        {/* Form Section */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500 focus:outline-none transition-all"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500 focus:outline-none transition-all"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500 focus:outline-none transition-all"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Message
              </label>
              <textarea
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500 focus:outline-none transition-all"
                placeholder="Write your message here"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="5"
                required
              />
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="w-full md:w-auto bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-3 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}