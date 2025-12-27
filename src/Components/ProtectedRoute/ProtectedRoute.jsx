import React from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../config/firebase';
import { Navigate, Outlet } from 'react-router-dom';

const adminEmails = ['egyptmoontravel25@gmail.com', 'habibaorgami@gmail.com'];

export default function ProtectedRoute() {
  const [user, loading] = useAuthState(auth);

  // Check if the user is an admin
  const isAdmin = user && adminEmails.includes(user.email);

  // If still loading, show nothing (or a loading spinner)
  if (loading) {
    return null; // Or return a loading spinner
  }

  // If the user is not an admin, redirect to the home page
  if (!isAdmin) {
    return <Navigate to="/home" replace />;
  }

  // If the user is an admin, render the protected routes
  return <Outlet />;
}