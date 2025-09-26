import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext.js';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 px-4">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products">
          <button className="bg-slate-900 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-700 transition duration-300">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-2 sm:p-4">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Your Shopping Cart</h1>
      <div className="lg:flex lg:space-x-8">
        <div className="lg:w-2/3">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white shadow-md rounded-lg p-2 sm:p-4 flex items-center space-x-2 sm:space-x-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded flex-shrink-0" />
                <div className="flex-grow min-w-0">
                  <h2 className="font-semibold text-sm sm:text-lg leading-tight truncate">{item.title}</h2>
                  <p className="text-gray-600 text-xs sm:text-base">${item.price.toFixed(2)}</p>
                  <div className="flex sm:hidden items-center space-x-2 mt-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 rounded-full bg-gray-200"><FaMinus size={10} /></button>
                    <span className="font-bold text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 rounded-full bg-gray-200"><FaPlus size={10} /></button>
                  </div>
                </div>
                <div className="hidden sm:flex items-center space-x-3">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"><FaMinus size={12} /></button>
                  <span className="font-bold text-lg">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"><FaPlus size={12} /></button>
                </div>
                <div className="text-right flex flex-col items-end justify-between ml-2">
                  <p className="font-bold text-sm sm:text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 mt-2"><FaTrash size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/3 mt-8 lg:mt-0">
          <div className="bg-white shadow-md rounded-lg p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Shipping</span>
              <span className="text-green-500">FREE</span>
            </div>
            <hr className="my-4" />
            <div className="flex justify-between font-bold text-xl">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="block w-full"> 
              <button className="w-full mt-6 bg-slate-900 text-white font-semibold py-3 rounded-lg hover:bg-gray-700 transition duration-300">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;