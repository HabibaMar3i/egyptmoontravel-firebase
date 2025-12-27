import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { db } from '../../config/firebase';
import { collection, addDoc } from 'firebase/firestore';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function ZoomBooking() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState(null);
  const [time, setTime] = useState('');
  const [bgImageLoaded, setBgImageLoaded] = useState(false);

  // Preload the background image
  useEffect(() => {
    const img = new Image();
    img.src = 'https://imgur.com/JtocWTq.jpeg'; // Replace with your image URL
    img.onload = () => setBgImageLoaded(true);
  }, []);

  // List of topics
  const topics = [
    'The Egyptian mythology',
    'Healing in ancient Egypt',
    'Sacred geometry',
    'Power of the temples and the alignment with Chakras',
    'Power of the moon and the sun in ancient Egypt',
    'Explanation of Dendera zodiac',
    'Astronomy and sacred alignment with the Egyptian buildings',
  ];

  // Available time slots (9:00 to 17:00 Egypt time)
  const timeSlots = [];
  for (let hour = 9; hour <= 17; hour++) {
    timeSlots.push(`${hour}:00`);
  }

  // Convert Egypt time to user's local time
  const convertToLocalTime = (time, date) => {
    const egyptTimeZone = 'Africa/Cairo';
    const selectedDateTime = `${date.toISOString().split('T')[0]}T${time}:00`;
    const egyptDate = new Date(selectedDateTime + 'Z'); // Treat as UTC

    // Format the time in the user's local time zone
    const localTime = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: egyptTimeZone,
    }).format(egyptDate);

    return localTime;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name || !email || !phone || !topic || !date || !time) {
      toast.error('Please fill out all fields');
      return;
    }

    const webAppUrl =
      'https://script.google.com/macros/s/AKfycbwT12k3IplpS0sqItKnRlKK_UjjnnDShJAvRtxEKPudZDQO7tbrHteYfHiFkSBFYkWGVQ/exec'; // Replace with your Google Apps Script URL

    try {
      // Save to Firebase Firestore
      await addDoc(collection(db, 'zoomBookings'), {
        name,
        email,
        phone,
        topic,
        date: date.toISOString().split('T')[0], // Save date as YYYY-MM-DD
        time: convertToLocalTime(time, date), // Save time in user's local time
        timestamp: new Date(),
      });

      // Send to Google App Script
      await fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          topic,
          date: date.toISOString().split('T')[0],
          time: convertToLocalTime(time, date),
        }),
      });

      toast.success('Booking submitted successfully!');
      setName('');
      setEmail('');
      setPhone('');
      setTopic('');
      setDate(null);
      setTime('');
    } catch (error) {
      console.error('Error handling booking: ', error);
      toast.error('Failed to submit booking');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        backgroundImage: bgImageLoaded ? "url('https://imgur.com/JtocWTq.jpeg')" : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Toaster position="top-right" />
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl max-w-3xl w-full overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Book a Zoom Session</h1>
          <p className="text-white/90 text-lg">
            Choose a topic, date, and time for your session. You'll receive a confirmation email after booking.
          </p>
          <p className="text-white/80 text-sm mt-2">
            For direct inquiries, contact{' '}
            <a href="mailto:nohaaly.hatem@gmail.com" className="underline">
              nohaaly.hatem@gmail.com
            </a>.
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
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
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
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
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
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select a Topic
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
              >
                <option value="" disabled>Choose a topic</option>
                {topics.map((topic, index) => (
                  <option key={index} value={topic}>{topic}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select a Date
              </label>
              <DatePicker
                selected={date}
                onChange={(date) => setDate(date)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                placeholderText="Select a date"
                minDate={new Date()}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select a Time (Egypt Time)
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="" disabled>Choose a time</option>
                {timeSlots.map((slot, index) => (
                  <option key={index} value={slot}>{slot} (Egypt Time)</option>
                ))}
              </select>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="w-full md:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Book Session
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}