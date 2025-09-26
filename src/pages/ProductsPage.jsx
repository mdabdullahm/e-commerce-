import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { motion as Motion} from 'framer-motion';
import { containerVariants } from '../utils/animations';

const fetchProducts = async () => {
  const res = await fetch('https://fakestoreapi.com/products');
  if (!res.ok) throw new Error('Network response was not ok while fetching products.');
  return res.json();
};

const fetchCategories = async () => {
  const res = await fetch('https://fakestoreapi.com/products/categories');
  if (!res.ok) throw new Error('Network response was not ok while fetching categories.');
  return res.json();
};

const ProductsPage = () => {
  const [sortType, setSortType] = useState('default');
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';

  const { data: products = [], isLoading: productsLoading, isError: productsError } = useQuery({ 
    queryKey: ['products'], 
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, 
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({ 
    queryKey: ['categories'], 
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 60, 
  });
  
  const allCategories = useMemo(() => ['all', ...categories], [categories]);

  const filteredProducts = useMemo(() => {
    let tempProducts = [...products];
    const query = searchParams.get('q')?.toLowerCase() || '';

    if (query) {
      tempProducts = tempProducts.filter(p => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    }
    
    if (selectedCategory !== 'all') {
      tempProducts = tempProducts.filter(p => p.category === selectedCategory);
    }

    if (sortType === 'low-to-high') {
      tempProducts.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-to-low') {
      tempProducts.sort((a, b) => b.price - a.price);
    }

    return tempProducts;
  }, [products, searchParams, selectedCategory, sortType]);
  
  const handleCategoryClick = (category) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (category === 'all') {
      newSearchParams.delete('category');
    } else {
      newSearchParams.set('category', category);
    }
    setSearchParams(newSearchParams, { replace: true });
  };
  
  if (productsLoading || categoriesLoading) {
    return <LoadingSpinner />;
  }

  if (productsError) {
    return <div className="text-center text-red-500 text-2xl py-20">Failed to load products. Please try again later.</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">All Our Products</h1>
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {allCategories.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${selectedCategory === category ? 'bg-slate-900 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
          <div className="relative">
            <select value={sortType} onChange={(e) => setSortType(e.target.value)} className="appearance-none bg-white border border-gray-300 rounded-full px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="default">Default Sorting</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>
      </div>
      {searchParams.get('q') && (<p className="text-center text-lg mb-6">Showing results for: <span className="font-semibold">"{searchParams.get('q')}"</span></p>)}
      <Motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center" variants={containerVariants} initial="hidden" animate="visible">
        {filteredProducts.length > 0 ? (filteredProducts.map((product) => (<ProductCard key={product.id} product={product} />))) : (<div className="col-span-full text-center py-10"><h2 className="text-2xl font-semibold">No Products Found</h2><p className="text-gray-500 mt-2">Try adjusting your search or filters.</p></div>)}
      </Motion.div>
    </div>
  );
};

export default ProductsPage;