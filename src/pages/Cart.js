import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // Convert to rupees (1 USD = 83 INR)
  const convertToRupees = (amount) => {
    return (amount * 83).toFixed(2);
  };

  if (cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <FiShoppingBag className="text-6xl text-gray-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4 text-white">Your cart is empty</h2>
        <p className="text-gray-400 mb-8">Add some products to your cart!</p>
        <Link to="/products" className="bg-secondary hover:bg-accent text-primary font-bold py-3 px-8 rounded-lg inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-white">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 rounded-xl shadow-sm overflow-hidden">
            {cart.items.map((item) => (
              <div key={item.id} className="flex items-center p-4 border-b border-gray-700">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                
                <div className="flex-1 ml-4">
                  <h3 className="font-semibold text-white">{item.name}</h3>
                  <p className="text-gray-400 text-sm">{item.category}</p>
                  <p className="text-secondary font-bold">₹{convertToRupees(item.price)}</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-gray-600 rounded-lg">
                    <button
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                      className="p-2 hover:bg-gray-700 text-white"
                    >
                      <FiMinus />
                    </button>
                    <span className="px-4 py-2 text-white">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                      className="p-2 hover:bg-gray-700 text-white"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  
                  <div className="w-24 text-right">
                    <p className="font-bold text-white">₹{convertToRupees(item.price * item.quantity)}</p>
                  </div>
                  
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between mt-4">
            <Link to="/products" className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition">
              Continue Shopping
            </Link>
            <button
              onClick={() => dispatch(clearCart())}
              className="flex items-center text-red-400 hover:text-red-300"
            >
              <FiTrash2 className="mr-2" />
              Clear Cart
            </button>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="bg-gray-800 rounded-xl shadow-sm p-6 h-fit border border-gray-700">
          <h2 className="text-xl font-bold mb-6 text-white">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal ({cart.totalQuantity} items)</span>
              <span className="text-white">₹{convertToRupees(cart.totalAmount)}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Shipping</span>
              <span className="text-green-400">Free</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Tax (18%)</span>
              <span>₹{convertToRupees(cart.totalAmount * 0.18)}</span>
            </div>
            <hr className="border-gray-700" />
            <div className="flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>₹{convertToRupees(parseFloat(cart.totalAmount) * 1.18)}</span>
            </div>
          </div>
          
          <button className="w-full bg-secondary hover:bg-accent text-primary font-bold py-3 rounded-lg transition mb-4">
            Proceed to Checkout
          </button>
          
          <div className="text-sm text-gray-400">
            <p className="mb-2 flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              Free shipping on orders over ₹4000
            </p>
            <p className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              30-day return policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
