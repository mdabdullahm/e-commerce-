import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import HeroSlider from '../components/HeroSlider';
import { motion as Motion} from 'framer-motion';
import { containerVariants } from '../utils/animations';

const categoryImages = {
  "electronics": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1964&auto=format&fit=crop",
  "jewelery": "https://i.ibb.co.com/DP7YC1ZB/download-5.jpg",
  "men's clothing": "https://i.ibb.co.com/1fT98jyg/download-6.jpg",
  "women's clothing": "https://images.unsplash.com/photo-1552874869-5c39ec9288dc?q=80&w=1887&auto=format&fit=crop"
};

const fetchHomePageData = async () => {
    const [productsRes, categoriesRes] = await Promise.all([
      fetch('https://fakestoreapi.com/products?limit=8'),
      fetch('https://fakestoreapi.com/products/categories')
    ]);
    if (!productsRes.ok || !categoriesRes.ok) throw new Error('Network response was not ok');
    const products = await productsRes.json();
    const categories = await categoriesRes.json();
    return { products, categories };
};

const HomePage = () => {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['homePageData'],
        queryFn: fetchHomePageData,
        staleTime: 1000 * 60 * 5,
    });

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    e.target.reset();
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <div className="text-center text-red-500 text-2xl py-20">Failed to load data. Please try again.</div>;
  
  const { products: featuredProducts, categories } = data;

  return (
    <div className="space-y-12 md:space-y-20 mb-12">
      {/* Hero Slider */}
      <section>
        <HeroSlider />
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(category => (
            <Link 
              to={`/products?category=${encodeURIComponent(category)}`}
              key={category} 
              className="group relative block rounded-lg overflow-hidden text-center"
            >
              <div 
                className="h-48 bg-center bg-cover transform group-hover:scale-110 transition-transform duration-300" 
                style={{backgroundImage: `url(${categoryImages[category] || 'https://source.unsplash.com/random/400x300'})`}}
              >
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center p-2">
                  <h3 className="text-white text-xl font-bold capitalize drop-shadow-lg">{category}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
        <Motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-4 py-10">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="flex items-center justify-center h-16 w-16 mx-auto bg-blue-100 text-blue-600 rounded-full mb-4"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg></div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">We offer free shipping on all orders over $50, ensuring you get your products without any extra cost.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center h-16 w-16 mx-auto bg-green-100 text-green-600 rounded-full mb-4"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg></div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-gray-600">Your payments are processed securely through our encrypted payment gateway.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center h-16 w-16 mx-auto bg-purple-100 text-purple-600 rounded-full mb-4"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Our support team is available around the clock to assist you with any questions or issues.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md"><p className="text-gray-600 italic mb-4">"The quality of the products is amazing. I'm so happy with my purchase and the fast delivery. Will definitely shop here again!"</p><div className="flex items-center mt-4"><img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer" className="w-12 h-12 rounded-full mr-4" /><div><p className="font-semibold">Jane Doe</p><p className="text-sm text-gray-500">Verified Buyer</p></div></div></div>
          <div className="bg-white p-8 rounded-lg shadow-md"><p className="text-gray-600 italic mb-4">"Excellent customer service! They were very helpful in answering my questions. The whole process was smooth and easy."</p><div className="flex items-center mt-4"><img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Customer" className="w-12 h-12 rounded-full mr-4" /><div><p className="font-semibold">John Smith</p><p className="text-sm text-gray-500">Verified Buyer</p></div></div></div>
          <div className="bg-white p-8 rounded-lg shadow-md"><p className="text-gray-600 italic mb-4">"I love the unique collection they have. Found exactly what I was looking for. Highly recommended!"</p><div className="flex items-center mt-4"><img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Customer" className="w-12 h-12 rounded-full mr-4" /><div><p className="font-semibold">Emily Johnson</p><p className="text-sm text-gray-500">Verified Buyer</p></div></div></div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-blue-600">
        <div className="container mx-auto px-4 py-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-2">Subscribe to our Newsletter</h2>
          <p className="mb-6 opacity-80">Get the latest updates on new products and upcoming sales</p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex">
            <input type="email" placeholder="Your email address" required className="w-full px-4 py-3 rounded-l-lg text-gray-800 focus:outline-none"/>
            <button type="submit" className="bg-slate-900 text-white font-semibold px-6 py-3 rounded-r-lg hover:bg-gray-700 transition-colors duration-300">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;