import React, { useState, useContext, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaTimes, FaUserCircle, FaSearch, FaChevronDown } from 'react-icons/fa';
import { CartContext } from '../context/CartContext.js';
import { AuthContext } from '../context/AuthContext.js';

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const moreMenuRef = useRef(null);

  const closeAllMenus = () => {
      setIsMobileMenuOpen(false);
      setIsMoreMenuOpen(false);
  };
  const handleLogout = () => { logout(); closeAllMenus(); navigate('/'); };
  const handleSearch = (e) => { e.preventDefault(); if (searchTerm.trim()) { navigate(`/products?q=${searchTerm.trim()}`); setSearchTerm(''); closeAllMenus(); }};

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  const navLinkClass = ({ isActive }) => 
    `relative py-2 text-white transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${
      isActive ? 'font-bold after:scale-x-100' : 'font-normal'
    }`;
  
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* --- Logo --- */}
        <Link to="/" onClick={closeAllMenus} className="flex items-center space-x-2">
          <img src="/logo.svg" alt="Shopify Logo" className="h-8 w-8 invert" />
          <span className="text-3xl font-bold tracking-wider">Shopify</span>
        </Link>

        <div className="hidden lg:flex items-center space-x-8 font-medium">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/products" className={navLinkClass}>Products</NavLink>
          <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
          <div className="relative" ref={moreMenuRef}>
            <button onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)} className="flex items-center focus:outline-none py-2">
              More <FaChevronDown className={`w-3 h-3 ml-1 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {isMoreMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white text-gray-800 shadow-xl rounded-md py-2 z-50 animate-fadeIn">
                <Link to="/about" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 hover:bg-gray-100">About Us</Link>
                <Link to="/contact" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 hover:bg-gray-100">Contact</Link>
                <Link to="/faq" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 hover:bg-gray-100">FAQ</Link>
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." className="w-40 pl-4 pr-8 py-1.5 bg-white bg-opacity-20 text-white rounded-full text-sm placeholder-gray-300 focus:outline-none focus:bg-opacity-30"/>
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300"><FaSearch /></button>
            </form>
            <Link to="/cart" className="relative p-2 rounded-full hover:bg-white hover:bg-opacity-20"><FaShoppingCart className="h-6 w-6" />{totalItems > 0 && (<span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{totalItems}</span>)}</Link>
            {user ? (
              <div className="flex items-center space-x-2">
                <Link to="/profile" title={user.email} className="p-2 rounded-full hover:bg-white hover:bg-opacity-20"><FaUserCircle className="h-6 w-6" /></Link>
                <button onClick={handleLogout} className="text-sm font-medium hover:underline">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="bg-white text-blue-600 px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-100 transition-colors">Login</Link>
            )}
        </div>
        
        <div className="lg:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative p-2"><FaShoppingCart className="h-6 w-6" />{totalItems > 0 && (<span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{totalItems}</span>)}</Link>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="focus:outline-none">{isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}</button>
        </div>
      </nav>

      <div className={`lg:hidden absolute top-full left-0 w-full bg-gradient-to-r from-blue-600 to-indigo-700 shadow-md transition-all duration-300 ease-in-out overflow-y-auto ${isMobileMenuOpen ? 'max-h-[calc(100vh-84px)] border-t border-blue-500' : 'max-h-0'}`}>
        <div className="flex flex-col items-center space-y-4 p-6">
            <form onSubmit={handleSearch} className="w-full max-w-sm relative mb-4"><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search products..." className="w-full pl-4 pr-10 py-2 border bg-white bg-opacity-20 rounded-full placeholder-gray-300 text-white"/><button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300"><FaSearch /></button></form>
            <NavLink to="/" onClick={closeAllMenus} className="text-lg py-2">Home</NavLink>
            <NavLink to="/products" onClick={closeAllMenus} className="text-lg py-2">Products</NavLink>
            <NavLink to="/blog" onClick={closeAllMenus} className="text-lg py-2">Blog</NavLink>
            <NavLink to="/about" onClick={closeAllMenus} className="text-lg py-2">About Us</NavLink>
            <NavLink to="/contact" onClick={closeAllMenus} className="text-lg py-2">Contact</NavLink>
            <NavLink to="/faq" onClick={closeAllMenus} className="text-lg py-2">FAQ</NavLink>
            <hr className="w-full my-2 border-blue-500"/>
            {user ? (
              <>
                <Link to="/profile" onClick={closeAllMenus} className="flex items-center space-x-2 text-lg py-2"><FaUserCircle /><span>Profile</span></Link>
                <button onClick={handleLogout} className="text-red-400 font-semibold text-lg py-2">Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={closeAllMenus} className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg w-full text-center font-semibold">Login</Link>
            )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;