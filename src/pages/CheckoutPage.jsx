import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.js';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'; 

const CheckoutPage = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const total = subtotal;

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you! Your order has been placed successfully.');
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
        <div className="text-center py-20 px-4">
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">You cannot proceed to checkout with an empty cart.</p>
            <button onClick={() => navigate('/products')} className="bg-slate-900 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-700 transition duration-300">
                Continue Shopping
            </button>
        </div>
    )
  }

  return (
    <div className="container mx-auto p-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
              <div><label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label><input type="email" id="email" name="email" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label><input type="text" id="firstName" name="firstName" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
                <div><label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label><input type="text" id="lastName" name="lastName" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
              </div>
              <div className="mt-4"><label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label><input type="text" id="address" name="address" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div><label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label><input type="text" id="city" name="city" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
                <div><label htmlFor="zip" className="block text-sm font-medium text-gray-700">ZIP Code</label><input type="text" id="zip" name="zip" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
              </div>
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white font-semibold py-3 rounded-lg hover:bg-gray-700">Place Order</button>
          </form>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md lg:sticky lg:top-24 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2">{cartItems.map(item => (<div key={item.id} className="flex justify-between items-center text-sm"><div className="flex items-center min-w-0"><img src={item.image} alt={item.title} className="w-12 h-12 object-contain rounded mr-3 flex-shrink-0" /><div className="min-w-0"><p className="font-medium text-gray-800 truncate">{item.title}</p><p className="text-gray-500">Qty: {item.quantity}</p></div></div><p className="font-semibold ml-2">${(item.price * item.quantity).toFixed(2)}</p></div>))}</div>
          <hr className="my-4"/><div className="space-y-2"><div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="flex justify-between text-gray-600"><span>Shipping</span><span>$0.00</span></div></div>
          <hr className="my-4"/><div className="flex justify-between font-bold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
};
export default CheckoutPage;