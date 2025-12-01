import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { FiStar, FiShoppingCart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  // Convert USD to INR (1 USD = 83 INR)
  const convertToRupees = (price) => {
    return (price * 83).toFixed(2);
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-700 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stock < 10 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            Only {product.stock} left
          </span>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-white truncate">{product.name}</h3>
          <span className="text-lg font-bold text-secondary">₹{convertToRupees(product.price)}</span>
        </div>
        
        <p className="text-gray-300 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={i < Math.floor(product.rating) ? 'fill-current' : ''}
                />
              ))}
            </div>
            <span className="text-sm text-gray-300 ml-2">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-300 bg-gray-700 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-primary hover:bg-gray-900 text-secondary font-bold rounded-lg transition duration-300 border border-gray-700"
        >
          <FiShoppingCart />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
