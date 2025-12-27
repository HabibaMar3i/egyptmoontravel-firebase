import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../config/firebase.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
} from 'firebase/auth';
import toast, { Toaster } from 'react-hot-toast';

export default function Authentication() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [isSignUp, setIsSignUp] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const preloadImage = () => {
      const img = new Image();
      img.src = 'https://i.imgur.com/YqeslLz.jpeg'; // Replace with your actual image path
    };
    preloadImage();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        toast.success('Successfully logged in!');
        if (
          user.email === 'habibaorgami@gmail.com' ||
          user.email === 'egyptmoontravel25@gmail.com'
        ) {
          navigate('/admin/homepage');
        } else {
          navigate('/');
        }
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success('Account created successfully!');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Welcome back!');
      }
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        try {
          await signInWithEmailAndPassword(auth, email, password);
          toast.success('Welcome back!');
        } catch (signInError) {
          setError('Invalid password for existing account');
          toast.error('Invalid password for existing account');
        }
      } else {
        setError(error.message);
        toast.error(error.message);
      }
    }
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success('Successfully signed in with Google!');
    } catch (error) {
      setError('Error signing in with Google');
      toast.error('Error signing in with Google');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-8 lg:p-24">
      <Toaster position="top-right" />
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Form Section */}
        <div className="w-full md:w-1/2 p-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 text-center mb-6">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          {error && (
            <div className="mb-4 bg-red-100 text-red-600 rounded-md p-3 text-center">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-700 transition duration-200"
            >
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </button>
          </form>
          <div className="mt-4 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-gray-900 hover:text-gray-800 text-sm"
            >
              {isSignUp
                ? 'Already have an account? Sign In'
                : "Don't have an account? Sign Up"}
            </button>
          </div>
          <div className="mt-8">
            <div className="relative flex items-center">
              <div className="border-t border-gray-300 w-full"></div>
              <span className="px-4 text-gray-500 text-sm">OR</span>
              <div className="border-t border-gray-300 w-full"></div>
            </div>
            <button
              onClick={signInWithGoogle}
              className="mt-5 w-full flex items-center justify-center border border-gray-300 py-2 rounded-lg text-gray-600 font-semibold hover:bg-gray-100 transition duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 mr-2"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.5 0 6.3 1.4 8.2 2.6l6.1-6.1C34.4 3.2 29.4 1 24 1 14.7 1 6.9 6.9 4.2 15.2l7.4 5.8C13.3 13.2 18.2 9.5 24 9.5z"
                />
                <path
                  fill="#34A853"
                  d="M24 47c6.5 0 12-2.2 16-6l-7.4-5.8c-2.3 1.6-5.2 2.7-8.6 2.7-6.8 0-12.4-4.6-14.5-11.1l-7.5 5.8C6.8 40.7 14.6 47 24 47z"
                />
                <path
                  fill="#FBBC05"
                  d="M44.5 20.5H24v8.3h11.9c-1.2 3.3-3.4 5.8-6.4 7.6l7.4 5.8C40.8 38 44.5 31.9 44.5 24c0-1.2-.1-2.3-.3-3.5z"
                />
                <path
                  fill="#4285F4"
                  d="M9.1 27.5c-.5-1.4-.8-2.9-.8-4.5 0-1.6.3-3.1.8-4.5l-7.4-5.8C1.3 16.3 0 20 0 24c0 4 1.3 7.7 3.6 10.8l7.4-5.8z"
                />
              </svg>
              Sign in with Google
            </button>
          </div>
        </div>
        {/* Image Section */}
        <div
          className="hidden md:block w-full md:w-1/2 bg-cover bg-center"
          style={{ backgroundImage: `url('https://i.imgur.com/YqeslLz.jpeg')` }}
        ></div>
      </div>
    </div>
  );
}
