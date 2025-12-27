import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';

export default function AdminHomePage() {
  const [inquiriesList, setInquiriesList] = useState([]);
  const [zoomBookingsList, setZoomBookingsList] = useState([]);
  const [activeTab, setActiveTab] = useState('inquiries'); // State to manage active tab

  // Fetch inquiries data
  useEffect(() => {
    const getInquiriesList = async () => {
      try {
        const data = await getDocs(collection(db, 'inquiries'));
        const inquiries = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
        setInquiriesList(inquiries);
      } catch (err) {
        console.error(err);
      }
    };

    getInquiriesList();
  }, []);

  // Fetch zoom bookings data
  useEffect(() => {
    const getZoomBookingsList = async () => {
      try {
        const data = await getDocs(collection(db, 'zoomBookings'));
        const zoomBookings = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
        setZoomBookingsList(zoomBookings);
      } catch (err) {
        console.error(err);
      }
    };

    getZoomBookingsList();
  }, []);

  return (
    <div className="container mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">Admin Home Page</h1>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-6 py-2 rounded-t-lg ${
            activeTab === 'inquiries'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
          } focus:outline-none`}
        >
          Inquiries
        </button>
        <button
          onClick={() => setActiveTab('zoomBookings')}
          className={`px-6 py-2 rounded-t-lg ${
            activeTab === 'zoomBookings'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
          } focus:outline-none`}
        >
          Zoom Bookings
        </button>
      </div>

      {/* Inquiries Table */}
      {activeTab === 'inquiries' && (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white border border-gray-300">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="py-3 px-6 border-b text-center">Name</th>
                <th className="py-3 px-6 border-b text-center">Email</th>
                <th className="py-3 px-6 border-b text-center">Phone</th>
                <th className="py-3 px-6 border-b text-center">Message</th>
              </tr>
            </thead>
            <tbody>
              {inquiriesList.map((inquiry) => (
                <tr key={inquiry.id} className="hover:bg-gray-100">
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{inquiry.name}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{inquiry.email}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{inquiry.phone}</td>
                  <td className="py-3 px-6 border-b text-center">
                    <div className="max-h-24 overflow-y-auto text-left break-words">{inquiry.message}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Zoom Bookings Table */}
      {activeTab === 'zoomBookings' && (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white border border-gray-300">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="py-3 px-6 border-b text-center">Name</th>
                <th className="py-3 px-6 border-b text-center">Email</th>
                <th className="py-3 px-6 border-b text-center">Phone</th>
                <th className="py-3 px-6 border-b text-center">Topic</th>
                <th className="py-3 px-6 border-b text-center">Date</th>
                <th className="py-3 px-6 border-b text-center">Time</th>
              </tr>
            </thead>
            <tbody>
              {zoomBookingsList.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-100">
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{booking.name}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{booking.email}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{booking.phone}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{booking.topic}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{booking.date}</td>
                  <td className="py-3 px-6 border-b text-center whitespace-nowrap">{booking.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}