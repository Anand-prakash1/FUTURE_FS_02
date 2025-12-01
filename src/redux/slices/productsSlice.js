import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialProducts = [
  // Phones
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400',
    category: 'Phones',
    description: 'Latest iPhone with A17 Pro chip',
    rating: 4.8,
    stock: 20,
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
    category: 'Phones',
    description: 'Android flagship with AI features',
    rating: 4.7,
    stock: 25,
  },
  {
    id: 3,
    name: 'Google Pixel 8',
    price: 799.99,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
    category: 'Phones',
    description: 'Best camera phone',
    rating: 4.6,
    stock: 18,
  },
  
  // Laptops
  {
    id: 4,
    name: 'MacBook Pro 16"',
    price: 2499.99,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    category: 'Laptops',
    description: 'M3 Pro chip, 16GB RAM',
    rating: 4.9,
    stock: 12,
  },
  {
    id: 5,
    name: 'Dell XPS 15',
    price: 1799.99,
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400',
    category: 'Laptops',
    description: '4K OLED display',
    rating: 4.5,
    stock: 15,
  },
  {
    id: 6,
    name: 'HP Spectre x360',
    price: 1599.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
    category: 'Laptops',
    description: '2-in-1 convertible laptop',
    rating: 4.4,
    stock: 10,
  },
  
  // Electronics
  {
    id: 7,
    name: 'Sony WH-1000XM5',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Electronics',
    description: 'Noise cancelling headphones',
    rating: 4.7,
    stock: 30,
  },
  {
    id: 8,
    name: 'Apple Watch Series 9',
    price: 429.99,
    image: 'https://images.unsplash.com/photo-1434493650001-5d43a6fea0a6?w=400',
    category: 'Electronics',
    description: 'Smart watch with health tracking',
    rating: 4.6,
    stock: 22,
  },
  {
    id: 9,
    name: 'iPad Pro 12.9"',
    price: 1099.99,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    category: 'Electronics',
    description: 'M2 chip, Liquid Retina display',
    rating: 4.8,
    stock: 14,
  },
  
  // Fashion
  {
    id: 10,
    name: 'Nike Air Force 1',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400',
    category: 'Fashion',
    description: 'Classic white sneakers',
    rating: 4.5,
    stock: 50,
  },
  {
    id: 11,
    name: 'Leather Jacket',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
    category: 'Fashion',
    description: 'Genuine leather jacket',
    rating: 4.3,
    stock: 25,
  },
  {
    id: 12,
    name: 'Designer Sunglasses',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    category: 'Fashion',
    description: 'UV protection sunglasses',
    rating: 4.4,
    stock: 40,
  },
];

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(initialProducts);
      }, 500);
    });
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    filteredItems: [],
    categories: ['All', 'Phones', 'Laptops', 'Electronics', 'Fashion'],
    selectedCategory: 'All',
    status: 'idle',
    error: null,
  },
  reducers: {
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      if (action.payload === 'All') {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          product => product.category === action.payload
        );
      }
    },
    sortProducts: (state, action) => {
      const { type, order } = action.payload;
      state.filteredItems.sort((a, b) => {
        if (type === 'price') {
          return order === 'asc' ? a.price - b.price : b.price - a.price;
        }
        if (type === 'rating') {
          return order === 'asc' ? a.rating - b.rating : b.rating - a.rating;
        }
        return 0;
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { filterByCategory, sortProducts } = productsSlice.actions;
export default productsSlice.reducer;
