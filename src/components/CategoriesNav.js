import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { filterByCategory } from '../redux/slices/productsSlice';
import { Link } from 'react-router-dom';
import { FiSmartphone, FiMonitor, FiHeadphones, FiShoppingBag } from 'react-icons/fi';

const CategoriesNav = () => {
  const dispatch = useDispatch();
  const { selectedCategory } = useSelector((state) => state.products);

  const categories = [
    { name: 'Phones', icon: <FiSmartphone />, color: 'bg-blue-500' },
    { name: 'Laptops', icon: <FiMonitor />, color: 'bg-green-500' },
    { name: 'Electronics', icon: <FiHeadphones />, color: 'bg-purple-500' },
    { name: 'Fashion', icon: <FiShoppingBag />, color: 'bg-pink-500' },
  ];

  return (
    <div className="bg-gray-800 border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center py-3">
          <div className="flex items-center mb-3 md:mb-0">
            <span className="text-gray-300 mr-4">Categories:</span>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => dispatch(filterByCategory(category.name))}
                  className={`flex items-center space-x-2 px-3 py-1 rounded-full transition ${
                    selectedCategory === category.name
                      ? 'bg-secondary text-primary font-bold'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <span className={`${category.color} p-1 rounded`}>
                    {category.icon}
                  </span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link 
              to="/products" 
              className="text-secondary hover:text-accent font-medium flex items-center"
            >
              <span>View All Products</span>
              <span className="ml-1">→</span>
            </Link>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400 text-sm">Free shipping on ₹4000+</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesNav;
