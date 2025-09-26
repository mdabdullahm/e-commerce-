import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.js';
import { FaUserCircle, FaBoxOpen, FaSignOutAlt } from 'react-icons/fa';

const ProfilePage = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return null; 
  }
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="container mx-auto p-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">My Profile</h1>
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <div className="flex flex-col items-center">
          <FaUserCircle className="text-6xl text-gray-400 mb-4" />
          <h2 className="text-2xl font-semibold break-all">{user.email}</h2>
          <p className="text-gray-500 mt-2">Welcome back to Shopify!</p>
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/orders" className="flex items-center justify-center p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <FaBoxOpen className="mr-3 text-gray-600" />
            <span className="font-medium">My Orders</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center p-4 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
          >
            <FaSignOutAlt className="mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;