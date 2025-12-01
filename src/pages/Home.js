import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../redux/slices/productsSlice';
import { FiTruck, FiShield, FiRefreshCw, FiStar } from 'react-icons/fi';

const Home = () => {
  const dispatch = useDispatch();
  const { filteredItems, status } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-gray-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to ShopEasy</h1>
          <p className="text-xl mb-8 opacity-90">
            Discover amazing products at great prices in Indian Rupees!
            Free shipping on orders over ₹4000!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/products"
              className="bg-secondary text-primary hover:bg-accent font-bold py-3 px-8 rounded-lg text-center transition shadow-lg"
            >
              Shop Now
            </a>
            <a
              href="/categories"
              className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg text-center transition"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-gray-800 p-6 rounded-xl text-center border border-gray-700">
            <FiTruck className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2 text-white">Free Shipping</h3>
            <p className="text-gray-300">On orders over ₹4000</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl text-center border border-gray-700">
            <FiRefreshCw className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2 text-white">30-Day Returns</h3>
            <p className="text-gray-300">Easy return policy</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl text-center border border-gray-700">
            <FiShield className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2 text-white">Secure Payment</h3>
            <p className="text-gray-300">100% secure transactions</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl text-center border border-gray-700">
            <FiStar className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2 text-white">Best Quality</h3>
            <p className="text-gray-300">Guaranteed quality products</p>
          </div>
        </div>
      </div>
      
      {/* Featured Products */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-white text-center">Featured Products</h2>
        
        {status === 'loading' && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary mx-auto"></div>
            <p className="mt-4 text-gray-300">Loading products...</p>
          </div>
        )}
        
        {status === 'succeeded' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredItems.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <a
            href="/products"
            className="bg-secondary hover:bg-accent text-primary font-bold py-3 px-8 rounded-lg text-lg inline-block transition shadow-lg"
          >
            View All Products
          </a>
        </div>
      </div>

      {/* Categories Section */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-white text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Phones', 'Laptops', 'Electronics', 'Fashion'].map((category) => (
            <a
              key={category}
              href={`/products?category=${category}`}
              className="bg-gray-800 hover:bg-gray-700 p-6 rounded-xl text-center border border-gray-700 transition group"
            >
              <div className="text-2xl font-bold text-secondary mb-2">{category}</div>
              <p className="text-gray-300">Shop now →</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
