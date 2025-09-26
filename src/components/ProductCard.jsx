import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaStar } from 'react-icons/fa';
import { motion as Motion } from 'framer-motion';
import { cardVariants } from '../utils/animations';
import { CartContext } from '../context/CartContext.js'; 

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Motion.div
      variants={cardVariants}
      className="group relative flex w-full max-w-xs flex-col overflow-hidden rounded-lg border border-gray-100 bg-white shadow-md"
      whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      transition={{ duration: 0.3 }}
    >
      <Link className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl" to={`/product/${product.id}`}>
        <img className="peer absolute top-0 right-0 h-full w-full object-contain" src={product.image} alt={product.title} />
      </Link>
      
      <div className="mt-4 px-5 pb-5 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`}>
          <h5 className="text-md tracking-tight text-slate-900 h-12 overflow-hidden">
            {product.title}
          </h5>
        </Link>
        <div className="mt-2 mb-5 flex items-center justify-between">
          <p><span className="text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</span></p>
          <div className="flex items-center">
            <FaStar className="h-5 w-5 text-yellow-400" />
            <span className="mr-2 ml-1 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">{product.rating.rate}</span>
          </div>
        </div>
        <button 
          onClick={handleAddToCart}
          className="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors duration-300"
        >
          <FaShoppingCart className="mr-2 h-5 w-5" />
          Add to cart
        </button>
      </div>
    </Motion.div>
  );
};

export default ProductCard;