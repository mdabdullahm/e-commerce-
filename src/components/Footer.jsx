import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div><h3 className="text-lg font-bold mb-4">Shopify</h3><p className="text-gray-400">Your one-stop shop for everything amazing.</p></div>
          <div><h3 className="text-lg font-bold mb-4">Shop</h3><ul className="space-y-2"><li><Link to="/products" className="text-gray-400 hover:text-white">All Products</Link></li><li><Link to="/products?category=electronics" className="text-gray-400 hover:text-white">Electronics</Link></li></ul></div>
          <div><h3 className="text-lg font-bold mb-4">Information</h3><ul className="space-y-2"><li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li><li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li><li><Link to="/faq" className="text-gray-400 hover:text-white">FAQ</Link></li><li><Link to="/terms" className="text-gray-400 hover:text-white">Terms & Conditions</Link></li></ul></div>
          <div><h3 className="text-lg font-bold mb-4">Contact Us</h3><p className="text-gray-400">123 Shopping Lane</p><p className="text-gray-400">Email: support@shopify.demo</p></div>
        </div>
        <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-700"><p>&copy; {new Date().getFullYear()} Shopify. All rights reserved.</p></div>
      </div>
    </footer>
  );
};
export default Footer;