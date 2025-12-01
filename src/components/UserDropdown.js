import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout, loginSuccess } from '../redux/slices/userSlice';
import { Link } from 'react-router-dom';
import { FiUser, FiLogOut, FiSettings, FiShoppingBag, FiX } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

const UserDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const dropdownRef = useRef(null);
  const modalRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (modalRef.current && !modalRef.current.contains(event.target) && showLoginModal) {
        setShowLoginModal(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLoginModal]);

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
  };

  const handleGoogleLogin = () => {
    setShowLoginModal(true);
    
    setTimeout(() => {
      dispatch(loginSuccess({
        name: 'Google User',
        email: 'user@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        provider: 'google',
      }));
      setShowLoginModal(false);
      setIsOpen(false);
    }, 1500);
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      dispatch(loginSuccess({
        name: email.split('@')[0],
        email: email,
        avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=FFD700&color=000`,
        provider: 'email',
      }));
      setShowLoginModal(false);
      setIsOpen(false);
      setEmail('');
      setPassword('');
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition"
          >
            <FiUser className="text-white" />
            <span className="text-white">Login / Signup</span>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-700">
              <div className="p-4 border-b border-gray-700">
                <h3 className="font-bold text-white text-lg">Welcome to ShopEasy</h3>
                <p className="text-sm text-gray-400">Login to continue shopping</p>
              </div>
              
              <div className="p-4 space-y-3">
                <button
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center space-x-3 bg-white hover:bg-gray-100 text-gray-800 font-medium py-3 px-4 rounded-lg transition border border-gray-300"
                >
                  <FcGoogle className="text-2xl" />
                  <span className="font-semibold">Continue with Google</span>
                </button>
                
                <div className="flex items-center my-4">
                  <div className="flex-grow border-t border-gray-700"></div>
                  <span className="mx-4 text-gray-400 text-sm">OR</span>
                  <div className="flex-grow border-t border-gray-700"></div>
                </div>
                
                <form onSubmit={handleEmailLogin} className="space-y-3">
                  <div>
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-secondary hover:bg-accent text-primary font-bold py-3 rounded-lg transition"
                  >
                    Continue with Email
                  </button>
                </form>
                
                <div className="text-center mt-4">
                  <p className="text-sm text-gray-400">
                    New to ShopEasy?{' '}
                    <button 
                      onClick={() => setEmail('newuser@example.com')}
                      className="text-secondary hover:text-accent font-medium"
                    >
                      Create an account
                    </button>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Google Login Modal */}
        {showLoginModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div ref={modalRef} className="bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Google Login</h3>
                <button 
                  onClick={() => setShowLoginModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <FiX size={24} />
                </button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <FcGoogle size={32} />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Connecting to Google</h4>
                <p className="text-gray-400 mb-6">Please wait while we connect to your Google account...</p>
                
                <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                  <div className="bg-secondary h-2 rounded-full animate-pulse w-3/4"></div>
                </div>
                
                <p className="text-sm text-gray-500">
                  This is a demo. In a real app, you would be redirected to Google for authentication.
                </p>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 hover:bg-gray-800 p-2 rounded-lg transition"
      >
        <img
          src={user?.avatar}
          alt={user?.name}
          className="w-8 h-8 rounded-full border-2 border-secondary"
        />
        <span className="hidden md:inline text-white">{user?.name?.split(' ')[0]}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-700">
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center space-x-3">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-10 h-10 rounded-full border-2 border-secondary"
              />
              <div>
                <p className="font-bold text-white">{user?.name}</p>
                <p className="text-sm text-gray-400 truncate">{user?.email}</p>
              </div>
            </div>
            {user?.provider === 'google' && (
              <span className="inline-flex items-center mt-2 text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                <FcGoogle className="mr-1" /> Google Account
              </span>
            )}
          </div>
          
          <div className="p-2">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-lg transition text-white"
            >
              <FiUser />
              <span>My Profile</span>
            </Link>
            
            <Link
              to="/orders"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-lg transition text-white"
            >
              <FiShoppingBag />
              <span>My Orders</span>
            </Link>
            
            <Link
              to="/wishlist"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-lg transition text-white"
            >
              <FiSettings />
              <span>Wishlist</span>
            </Link>
            
            <div className="border-t border-gray-700 my-1"></div>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-lg transition w-full text-left text-red-400 mt-1"
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;
