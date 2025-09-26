import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { CartContext } from '../context/CartContext.js'; 

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!product) return <div className="text-center text-2xl text-red-500 mt-10">Product not found!</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden md:flex">
        <div className="md:w-1/2 p-8 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
        </div>
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{product.title}</h1>
          <div className="flex items-center mt-4">
            <div className="flex items-center">
              {[...Array(Math.round(product.rating.rate))].map((_, i) => <FaStar key={i} className="text-yellow-400" />)}
              {[...Array(5 - Math.round(product.rating.rate))].map((_, i) => <FaStar key={i} className="text-gray-300" />)}
            </div>
            <span className="text-gray-600 ml-2">({product.rating.count} reviews)</span>
          </div>
          <p className="text-gray-700 mt-6 leading-relaxed">{product.description}</p>
          <div className="mt-8"><span className="text-4xl font-ext-bold text-slate-900">${product.price.toFixed(2)}</span></div>
          <div className="mt-8">
            <button 
              onClick={() => addToCart(product)}
              className="w-full flex items-center justify-center rounded-md bg-slate-900 px-8 py-4 text-center text-lg font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300"
            >
              <FaShoppingCart className="mr-3" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;