import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { fetchProducts, filterByCategory, sortProducts } from '../redux/slices/productsSlice';
import { FiFilter, FiGrid, FiList } from 'react-icons/fi';

const Products = () => {
  const dispatch = useDispatch();
  const { filteredItems, categories, selectedCategory, status } = useSelector(
    (state) => state.products
  );
  const [viewMode, setViewMode] = React.useState('grid');
  const [sortType, setSortType] = React.useState('price');
  const [sortOrder, setSortOrder] = React.useState('desc');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(sortProducts({ type: sortType, order: sortOrder }));
  }, [sortType, sortOrder, dispatch]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-3xl font-bold mb-4 md:mb-0 text-white">All Products</h1>
        
        <div className="flex flex-wrap gap-4">
          {/* Category Filter */}
          <div className="flex items-center space-x-2">
            <FiFilter className="text-white" />
            <select
              value={selectedCategory}
              onChange={(e) => dispatch(filterByCategory(e.target.value))}
              className="bg-gray-800 text-white border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              {categories.map((category) => (
                <option key={category} value={category} className="bg-gray-800">
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
              className="bg-gray-800 text-white border border-gray-700 rounded-lg px-3 py-2"
            >
              <option value="price">Price</option>
              <option value="rating">Rating</option>
            </select>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="bg-gray-800 text-white border border-gray-700 rounded-lg px-3 py-2"
            >
              <option value="desc">High to Low</option>
              <option value="asc">Low to High</option>
            </select>
          </div>
          
          {/* View Toggle */}
          <div className="flex border border-gray-700 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-gray-700 text-white' : 'bg-gray-800 text-gray-400'}`}
            >
              <FiGrid />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-gray-700 text-white' : 'bg-gray-800 text-gray-400'}`}
            >
              <FiList />
            </button>
          </div>
        </div>
      </div>
      
      {/* Categories Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-white">Shop by Category</h2>
        <div className="flex flex-wrap gap-3">
          {categories.filter(cat => cat !== 'All').map((category) => (
            <button
              key={category}
              onClick={() => dispatch(filterByCategory(category))}
              className={`px-5 py-2 rounded-full transition ${
                selectedCategory === category
                  ? 'bg-secondary text-primary font-bold'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      {/* Products Count */}
      <div className="mb-6 text-gray-300">
        Showing {filteredItems.length} products
        {selectedCategory !== 'All' && ` in ${selectedCategory}`}
      </div>
      
      {/* Products Grid */}
      {status === 'loading' && (
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading products...</p>
        </div>
      )}
      
      {status === 'succeeded' && filteredItems.length > 0 ? (
        <div
          className={`grid gap-6 ${
            viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1'
          }`}
        >
          {filteredItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-800 rounded-xl">
          <p className="text-xl text-gray-400">No products found in this category</p>
          <button
            onClick={() => dispatch(filterByCategory('All'))}
            className="mt-4 bg-secondary text-primary font-bold py-2 px-6 rounded-lg hover:bg-accent transition"
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
