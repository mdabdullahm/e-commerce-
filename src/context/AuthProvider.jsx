import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast'; 

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData) => {
    const fakeUser = { email: userData.email };
    localStorage.setItem('user', JSON.stringify(fakeUser));
    setUser(fakeUser);
    toast.success(`Welcome back, ${fakeUser.email.split('@')[0]}!`);
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    toast.success("You have been logged out.");
  };

  const value = {
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};