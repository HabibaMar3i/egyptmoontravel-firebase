import React, { useEffect, useState } from 'react';
import 'flowbite';
import 'flowbite/dist/flowbite.css';
import 'aos/dist/aos.css';
import AOS from 'aos';
import 'react-datepicker/dist/react-datepicker.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom';
import Home from './Components/Home/Home';
import AboutUs from './Components/AboutUs/AboutUs';
import Layout from './Components/Layout/Layout';
import ContactUs from './Components/ContactUs/ContactUs';
import Services from './Components/Services/Services';
import OurProcess from './Components/OurProcess/OurProcess';
import NotFound from './Components/NotFound/NotFound';
import Gallery from './Components/Gallery/Gallery';
import FAQs from './Components/FAQs/FAQs';
import ChatButton from './Components/ChatButton/ChatButton';
import OurPrograms from './Components/OurPrograms/OurPrograms';
import Authentication from './Components/Authentication/Authentication';
import Inquiry from './Components/Inquiry/Inquiry';
import AdminChat from './Components/AdminChat/AdminChat';
import UserChat from './Components/UserChat/UserChat';
import ZoomBooking from './Components/Zoom/ZoomBooking'
import AdminHomePage from './Components/AdminHomePage/AdminHomePage';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Initialize AOS
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    });

    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  let routers = createHashRouter([
    {
      path: '',
      element: (
        <>
          <Layout />
          <ChatButton /> {/* Move ChatButton inside the RouterProvider context */}
        </>
      ),
      children: [
        { index: true, element: <Home /> },
        { path: 'home', element: <Home /> },
        { path: 'login', element: <Authentication /> },
        { path: 'aboutus', element: <AboutUs /> },
        { path: 'contactus', element: <ContactUs /> },
        { path: 'ourservices', element: <Services /> },
        { path: 'ourprocess', element: <OurProcess /> },
        { path: 'gallery', element: <Gallery /> },
        { path: 'faqs', element: <FAQs /> },
        { path: 'ourprograms', element: <OurPrograms /> },
        { path: 'inquiry', element: <Inquiry /> },     
        { path: 'userchat', element: <UserChat /> },
        {path: 'zoombooking', element: <ZoomBooking />},
        {
          path: 'admin',
          element: <ProtectedRoute />, // Protect admin routes
          children: [
            { path: 'chat', element: <AdminChat /> },
            { path: 'homepage', element: <AdminHomePage /> },
          ],
        },
        { path: '*', element: <NotFound /> },
      ],
    },
  ]);

  return (
    <div className="App">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="w-16 h-16 border-t-4 border-b-4 border-amber-500 border-solid rounded-full animate-spin"></div>
        </div>
      )}
      <RouterProvider router={routers} />
    </div>
  );
}