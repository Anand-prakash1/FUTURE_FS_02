import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiSearch, FiShoppingCart, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { filterByCategory } from '../redux/slices/productsSlice';
import UserDropdown from './UserDropdown';

const Navbar = () => {
  const cart = useSelector((state) => state.cart);
  const { categories } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const categoriesRef = useRef(null);

  // Close categories dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCategorySelect = (category) => {
    dispatch(filterByCategory(category));
    setIsCategoriesOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-primary text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold text-secondary">
            Shop<span className="text-white">Easy</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:block w-1/3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 pr-4 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="navbar-link text-white hover:text-secondary">
              Home
            </Link>
            
            {/* Categories Dropdown */}
            <div ref={categoriesRef} className="relative">
              <button
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                className="flex items-center space-x-1 navbar-link text-white hover:text-secondary"
              >
                <span>Categories</span>
                <FiChevronDown />
              </button>
              
              {isCategoriesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-700">
                  <div className="p-2">
                    {categories.filter(cat => cat !== 'All').map((category) => (
                      <button
                        key={category}
                        onClick={() => handleCategorySelect(category)}
                        className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition"
                      >
                        {category}
                      </button>
                    ))}
                    <div className="border-t border-gray-700 my-1"></div>
                    <Link
                      to="/products"
                      onClick={() => setIsCategoriesOpen(false)}
                      className="block px-4 py-2 text-secondary hover:bg-gray-700 rounded-lg transition"
                    >
                      View All Products →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/products" className="navbar-link text-white hover:text-secondary">
              Products
            </Link>
            
            {/* User Dropdown */}
            <UserDropdown />
            
            {/* Cart with badge */}
            <div className="relative">
              <Link to="/cart" className="p-2 hover:bg-gray-800 rounded-full flex items-center">
                <FiShoppingCart className="text-xl" />
                {cart.totalQuantity > 0 && (
                  <span className="absolute -top-1 -right-1 bg-secondary text-primary text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.totalQuantity}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-800 rounded-lg"
          >
            {isMobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 pr-4 rounded-lg bg-gray-800 text-white placeholder-gray-400"
                />
                <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
              </div>
            </div>

            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="navbar-link text-white hover:text-secondary py-2"
              >
                Home
              </Link>
              
              {/* Mobile Categories */}
              <div>
                <div className="text-gray-400 text-sm mb-2">CATEGORIES</div>
                <div className="grid grid-cols-2 gap-2">
                  {categories.filter(cat => cat !== 'All').map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      className="text-left px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg transition"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              <Link
                to="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="navbar-link text-white hover:text-secondary py-2"
              >
                All Products
              </Link>
              
              {/* Mobile User Dropdown */}
              <div className="py-2">
                <UserDropdown />
              </div>
              
              {/* Mobile Cart */}
              <Link
                to="/cart"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center space-x-2 navbar-link text-white hover:text-secondary py-2"
              >
                <FiShoppingCart />
                <span>Cart</span>
                {cart.totalQuantity > 0 && (
                  <span className="bg-secondary text-primary text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.totalQuantity}
                  </span>
                )}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
