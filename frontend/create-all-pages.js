import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create directories
const directories = [
  'src/pages',
  'src/pages/admin',
  'src/components',
  'src/components/admin',
  'src/contexts',
  'src/api',
  'src/styles'
];

directories.forEach(dir => {
  const dirPath = join(__dirname, dir);
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
    console.log(`📁 Created directory: ${dir}`);
  }
});

// Define all page files with their content
const pages = [
  {
    path: 'src/pages/Login.jsx',
    content: `import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        navigate('/');
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white rounded-2xl shadow-xl p-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Welcome Back
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your GlowHub account
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                <FiMail className="inline mr-2" />
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent focus:z-10 sm:text-sm"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                <FiLock className="inline mr-2" />
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent focus:z-10 sm:text-sm"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <Link to="/forgot-password" className="font-medium text-pink-600 hover:text-pink-500">
                Forgot password?
              </Link>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <FiLogIn className="h-5 w-5 text-pink-500 group-hover:text-pink-400" />
              </span>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-pink-600 hover:text-pink-500">
                Sign up here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;`
  },
  // ... other pages remain the same as before ...
];

// Define all component files
const components = [
  {
    path: 'src/components/Layout.jsx',
    content: `import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { FiShoppingCart, FiUser, FiLogOut, FiPackage, FiHome } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';

const Layout = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartItemsCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <FaCrown className="text-2xl text-pink-600" />
              <span className="text-xl font-bold text-gray-900">GlowHub</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-pink-600 flex items-center">
                <FiHome className="mr-2" /> Home
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-pink-600 flex items-center">
                <FiPackage className="mr-2" /> Products
              </Link>
              
              {isAdmin && (
                <Link to="/admin" className="text-gray-700 hover:text-pink-600 flex items-center">
                  <FaCrown className="mr-2" /> Admin
                </Link>
              )}
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <Link to="/cart" className="relative">
                <FiShoppingCart className="text-2xl text-gray-700 hover:text-pink-600" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700">
                    <FiUser className="text-xl" />
                    <span className="hidden md:inline">{user?.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block z-50">
                    <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      Profile
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      My Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login" className="text-gray-700 hover:text-pink-600">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">GlowHub Cosmetics</h3>
              <p className="text-gray-400">
                Your premier destination for quality cosmetics and beauty products.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/products" className="text-gray-400 hover:text-white">All Products</Link></li>
                <li><Link to="/" className="text-gray-400 hover:text-white">New Arrivals</Link></li>
                <li><Link to="/" className="text-gray-400 hover:text-white">Best Sellers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">Contact: +254 700 000 000</li>
                <li className="text-gray-400">Email: support@glowhub.com</li>
                <li className="text-gray-400">Hours: 8AM - 6PM</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Payment Methods</h4>
              <div className="flex space-x-2">
                <div className="bg-white text-black px-3 py-1 rounded">M-Pesa</div>
                <div className="bg-white text-black px-3 py-1 rounded">Card</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} GlowHub Cosmetics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;`
  },
  // ... other components remain the same ...
];

// Define all context files
const contexts = [
  {
    path: 'src/contexts/AuthContext.jsx',
    content: `import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await authAPI.getMe();
        setUser(response.data.data);
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { data } = response.data;
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed');
      return { success: false, error: error.response?.data?.error };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      const { data } = response.data;
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      toast.success('Registration successful!');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Registration failed');
      return { success: false, error: error.response?.data?.error };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      // Ignore logout errors
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      toast.success('Logged out successfully');
    }
  };

  const updateProfile = async (userData) => {
    try {
      const response = await authAPI.updateProfile(userData);
      setUser(response.data.data);
      toast.success('Profile updated successfully');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Update failed');
      return { success: false, error: error.response?.data?.error };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};`
  },
  {
    path: 'src/contexts/CartContext.jsx',
    content: `import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../api';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCart(response.data.data);
    } catch (error) {
      // Cart might not exist yet
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      const response = await cartAPI.addToCart({
        productId: product._id,
        quantity
      });
      setCart(response.data.data);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add to cart');
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const response = await cartAPI.updateCartItem(itemId, { quantity });
      setCart(response.data.data);
      toast.success('Cart updated');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update cart');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await cartAPI.removeCartItem(itemId);
      setCart(response.data.data);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await cartAPI.clearCart();
      setCart({ items: [] });
      toast.success('Cart cleared');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to clear cart');
    }
  };

  const value = {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    cartItemsCount: cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0,
    cartTotal: cart?.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};`
  }
];

// Define all API files - FIXED: Single clean version
const apiFiles = [
  {
    path: 'src/api/index.js',
    content: `import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  updateProfile: (userData) => api.put('/auth/update-profile', userData),
  logout: () => api.post('/auth/logout'),
};

// Products API
export const productsAPI = {
  getProducts: (params) => api.get('/products', { params }),
  getProduct: (id) => api.get(\`/products/\${id}\`),
  getProductBySlug: (slug) => api.get(\`/products/slug/\${slug}\`),
  getFeatured: () => api.get('/products/featured'),
  getNewArrivals: () => api.get('/products/new-arrivals'),
  getBestSelling: () => api.get('/products/best-selling'),
  getRelated: (id) => api.get(\`/products/\${id}/related\`),
  createProduct: (data) => api.post('/products', data),
  updateProduct: (id, data) => api.put(\`/products/\${id}\`, data),
  deleteProduct: (id) => api.delete(\`/products/\${id}\`),
  getLowStock: () => api.get('/products/low-stock'),
  getStats: () => api.get('/products/stats'),
};

// Categories API
export const categoriesAPI = {
  getCategories: () => api.get('/categories'),
  getCategory: (id) => api.get(\`/categories/\${id}\`),
  createCategory: (data) => api.post('/categories', data),
  updateCategory: (id, data) => api.put(\`/categories/\${id}\`, data),
  deleteCategory: (id) => api.delete(\`/categories/\${id}\`),
};

// Orders API
export const ordersAPI = {
  getOrders: (params) => api.get('/orders', { params }),
  getMyOrders: () => api.get('/orders/my-orders'),
  getOrder: (id) => api.get(\`/orders/\${id}\`),
  createOrder: (data) => api.post('/orders', data),
  updateOrder: (id, data) => api.put(\`/orders/\${id}\`, data),
  deleteOrder: (id) => api.delete(\`/orders/\${id}\`),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (data) => api.post('/cart/add', data),
  updateCartItem: (itemId, data) => api.put(\`/cart/\${itemId}\`, data),
  removeCartItem: (itemId) => api.delete(\`/cart/\${itemId}\`),
  clearCart: () => api.delete('/cart/clear'),
};

// Users API
export const usersAPI = {
  getUsers: (params) => api.get('/users', { params }),
  getUser: (id) => api.get(\`/users/\${id}\`),
  updateUser: (id, data) => api.put(\`/users/\${id}\`, data),
  deleteUser: (id) => api.delete(\`/users/\${id}\`),
  getStats: () => api.get('/users/stats'),
};

// Reviews API
export const reviewsAPI = {
  getReviews: (productId) => api.get(\`/products/\${productId}/reviews\`),
  createReview: (productId, data) => api.post(\`/products/\${productId}/reviews\`, data),
  updateReview: (reviewId, data) => api.put(\`/reviews/\${reviewId}\`, data),
  deleteReview: (reviewId) => api.delete(\`/reviews/\${reviewId}\`),
};

// Upload API
export const uploadAPI = {
  uploadImage: (formData) => api.post('/upload/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  deleteImage: (publicId) => api.delete(\`/upload/\${publicId}\`),
};

// M-Pesa API
export const mpesaAPI = {
  lipaNaMpesa: (data) => api.post('/mpesa/lipa-na-mpesa', data),
  mpesaCallback: (data) => api.post('/mpesa/callback', data),
  queryTransaction: (checkoutRequestId) => api.get(\`/mpesa/query/\${checkoutRequestId}\`),
};

export default api;`
  }
];

// Define style files
const styleFiles = [
  {
    path: 'src/styles/globals.css',
    content: `@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom Styles */
@layer base {
  body {
    @apply text-gray-900 bg-gray-50;
  }

  h1 {
    @apply text-4xl font-bold;
  }

  h2 {
    @apply text-3xl font-bold;
  }

  h3 {
    @apply text-2xl font-semibold;
  }

  input, textarea, select {
    @apply focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent;
  }
}

@layer components {
  .btn-primary {
    @apply bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed;
  }

  .btn-secondary {
    @apply bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors;
  }

  .btn-outline {
    @apply border-2 border-pink-600 text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-pink-50 transition-colors;
  }

  .card {
    @apply bg-white rounded-lg shadow-md p-6;
  }

  .input-field {
    @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent;
  }

  .badge {
    @apply inline-block px-2 py-1 text-xs font-semibold rounded-full;
  }

  .badge-success {
    @apply bg-green-100 text-green-800;
  }

  .badge-warning {
    @apply bg-yellow-100 text-yellow-800;
  }

  .badge-danger {
    @apply bg-red-100 text-red-800;
  }

  .badge-info {
    @apply bg-blue-100 text-blue-800;
  }

  .badge-pink {
    @apply bg-pink-100 text-pink-800;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  @apply bg-gray-100;
}

::-webkit-scrollbar-thumb {
  @apply bg-pink-300 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-pink-400;
}

/* Loading Spinner */
.spinner {
  @apply animate-spin rounded-full border-2 border-pink-600 border-t-transparent;
}

/* Line clamp utilities */
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* Custom animations */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

@keyframes slide-in {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}

/* Toast customization */
.toast {
  @apply font-medium rounded-lg shadow-lg;
}

/* Product image hover effects */
.product-image {
  @apply transition-transform duration-300;
}

.product-image:hover {
  @apply transform scale-105;
}

/* Gradient backgrounds */
.bg-gradient-pink {
  @apply bg-gradient-to-r from-pink-500 to-purple-600;
}

.bg-gradient-pink-light {
  @apply bg-gradient-to-br from-pink-50 to-purple-50;
}

/* Form focus styles */
.form-input:focus, .form-textarea:focus, .form-select:focus {
  @apply ring-2 ring-pink-500 ring-opacity-50 border-transparent;
}

/* Custom utilities */
.text-balance {
  text-wrap: balance;
}

.shadow-soft {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.shadow-hard {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

/* Mobile menu animations */
.mobile-menu-enter {
  transform: translateX(-100%);
}

.mobile-menu-enter-active {
  transform: translateX(0);
  transition: transform 300ms ease-in-out;
}

.mobile-menu-exit {
  transform: translateX(0);
}

.mobile-menu-exit-active {
  transform: translateX(-100%);
  transition: transform 300ms ease-in-out;
}

/* Loading skeleton */
.skeleton {
  @apply animate-pulse bg-gray-200 rounded;
}

.skeleton-text {
  @apply h-4 skeleton;
}

.skeleton-image {
  @apply skeleton aspect-square;
}

/* Container queries */
@container (min-width: 640px) {
  .card {
    @apply p-8;
  }
}`
  }
];

// Additional files needed
const additionalFiles = [
  {
    path: 'src/App.jsx',
    content: `import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';

// Layouts
import Layout from './components/Layout';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminOrders from './pages/admin/Orders';
import AdminUsers from './pages/admin/Users';
import AdminCategories from './pages/admin/Categories';

// Styles
import './styles/globals.css';

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color: '#333',
                border: '1px solid #e5e7eb',
              },
              success: {
                style: {
                  borderLeft: '4px solid #10b981',
                },
              },
              error: {
                style: {
                  borderLeft: '4px solid #ef4444',
                },
              },
            }}
          />
          
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="cart" element={<Cart />} />
              
              {/* Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="checkout" element={<Checkout />} />
                <Route path="order-success/:id" element={<OrderSuccess />} />
                <Route path="profile" element={<Profile />} />
                <Route path="orders" element={<Orders />} />
                <Route path="wishlist" element={<Wishlist />} />
              </Route>
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="categories" element={<AdminCategories />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;`
  },
  {
    path: 'src/main.jsx',
    content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
  },
  {
    path: 'src/pages/Home.jsx',
    content: `import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../api';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { FiTruck, FiShield, FiTag, FiStar } from 'react-icons/fi';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSelling, setBestSelling] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [featuredRes, newArrivalsRes, bestSellingRes, categoriesRes] = await Promise.all([
        productsAPI.getFeatured(),
        productsAPI.getNewArrivals(),
        productsAPI.getBestSelling(),
        productsAPI.getCategories()
      ]);

      setFeaturedProducts(featuredRes.data.data || []);
      setNewArrivals(newArrivalsRes.data.data || []);
      setBestSelling(bestSellingRes.data.data || []);
      setCategories(categoriesRes.data.data || []);
    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl overflow-hidden mb-16">
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Your Perfect Glow
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Premium cosmetics, authentic beauty. Shop the best brands at amazing prices.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-white text-pink-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-pink-600 to-transparent"></div>
      </section>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
            <FiTruck className="text-2xl text-pink-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Free Delivery</h3>
          <p className="text-gray-600">Free delivery on orders above Ksh 5,000</p>
        </div>
        <div className="text-center p-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
            <FiShield className="text-2xl text-pink-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">100% Authentic</h3>
          <p className="text-gray-600">Guaranteed genuine products</p>
        </div>
        <div className="text-center p-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
            <FiTag className="text-2xl text-pink-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
          <p className="text-gray-600">Competitive pricing on all products</p>
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Shop by Category</h2>
            <Link to="/products" className="text-pink-600 hover:text-pink-700 font-semibold">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(0, 6).map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <FiStar className="text-3xl text-pink-600 mr-3" />
            <h2 className="text-3xl font-bold">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/products"
              className="inline-block bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-700"
            >
              View All Products
            </Link>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <Link to="/products?sort=newest" className="text-pink-600 hover:text-pink-700 font-semibold">
              See More →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 mb-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-6">
            Subscribe to our newsletter for exclusive offers, beauty tips, and new arrivals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;`
  }
];

// Combine all files - FIXED: No duplicate arrays
const allFiles = [
  ...pages,
  ...components,
  ...contexts,
  ...apiFiles,
  ...styleFiles,
  ...additionalFiles
];

// Create all files
allFiles.forEach(file => {
  try {
    writeFileSync(join(__dirname, file.path), file.content);
    console.log(`✅ Created file: ${file.path}`);
  } catch (error) {
    console.error(`❌ Error creating ${file.path}:`, error.message);
  }
});
// Add these to your components array

const missingComponents = [
  {
    path: 'src/components/ProtectedRoute.jsx',
    content: `import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;`
  },
  {
    path: 'src/components/AdminRoute.jsx',
    content: `import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminRoute;`
  },
  {
    path: 'src/pages/Products.jsx',
    content: `import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI, categoriesAPI } from '../api';
import ProductCard from '../components/ProductCard';
import { FiFilter, FiGrid, FiList, FiSearch } from 'react-icons/fi';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
    view: 'grid'
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, [filters.category]);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        productsAPI.getProducts({
          category: filters.category || undefined,
          sort: filters.sort,
          limit: 20
        }),
        categoriesAPI.getCategories()
      ]);

      setProducts(productsRes.data.data || []);
      setCategories(categoriesRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    
    if (name === 'category') {
      if (value) {
        setSearchParams({ category: value });
      } else {
        setSearchParams({});
      }
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
  };

  const filteredProducts = products.filter(product => {
    if (searchTerm) {
      return product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             product.description.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">All Products</h1>
        <p className="text-gray-600">Discover our premium collection of cosmetics</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow p-6 sticky top-24">
            <div className="flex items-center mb-6">
              <FiFilter className="text-pink-600 mr-2" />
              <h3 className="text-lg font-semibold">Filters</h3>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Category</h4>
              <div className="space-y-2">
                <button
                  onClick={() => handleFilterChange('category', '')}
                  className={\`block w-full text-left px-3 py-2 rounded-lg \${!filters.category ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}\`}
                >
                  All Categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category._id}
                    onClick={() => handleFilterChange('category', category._id)}
                    className={\`block w-full text-left px-3 py-2 rounded-lg \${filters.category === category._id ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}\`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Price Range</h4>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            {/* Sort Options */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Sort By</h4>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:w-3/4">
          {/* Search and View Controls */}
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <form onSubmit={handleSearch} className="flex-1">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
              </form>

              <div className="flex items-center space-x-4">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => handleFilterChange('view', 'grid')}
                    className={\`p-2 rounded \${filters.view === 'grid' ? 'bg-white shadow' : ''}\`}
                  >
                    <FiGrid />
                  </button>
                  <button
                    onClick={() => handleFilterChange('view', 'list')}
                    className={\`p-2 rounded \${filters.view === 'list' ? 'bg-white shadow' : ''}\`}
                  >
                    <FiList />
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  {filteredProducts.length} products
                </div>
              </div>
            </div>
          </div>

          {/* Products */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <FiSearch className="text-4xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
              <p className="text-gray-600">
                {searchTerm ? 'Try adjusting your search' : 'No products available in this category'}
              </p>
            </div>
          ) : (
            <div className={\`gap-6 \${filters.view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-6'}\`}>
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination would go here */}
          {filteredProducts.length > 0 && (
            <div className="mt-8 flex justify-center">
              <div className="flex space-x-2">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">Previous</button>
                <button className="px-4 py-2 border rounded-lg bg-pink-600 text-white">1</button>
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">2</button>
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">3</button>
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">Next</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;`
  },
  {
    path: 'src/pages/ProductDetail.jsx',
    content: `import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsAPI } from '../api';
import { useCart } from '../contexts/CartContext';
import { FiShoppingCart, FiHeart, FiShare2, FiStar, FiTruck, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productsAPI.getProduct(id);
      setProduct(response.data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('Added to cart!');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <button
          onClick={() => navigate('/products')}
          className="mt-4 bg-pink-600 text-white px-6 py-2 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-600 mb-6">
        <span className="hover:text-pink-600 cursor-pointer">Home</span>
        <span className="mx-2">/</span>
        <span className="hover:text-pink-600 cursor-pointer">Products</span>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.name}</span>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <img
                src={product.images?.[selectedImage]?.url || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800'}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            
            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={\`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden \${selectedImage === index ? 'border-pink-600' : 'border-gray-200'}\`}
                  >
                    <img
                      src={image.url}
                      alt={\`\${product.name} \${index + 1}\`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-gray-500 uppercase">{product.brand}</span>
              <h1 className="text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mt-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={\`w-5 h-5 \${i < Math.floor(product.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}\`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-gray-600">
                  {product.rating?.toFixed(1) || '0.0'} ({product.numReviews || 0} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center">
                <span className="text-3xl font-bold text-gray-900">
                  Ksh {product.price?.toLocaleString()}
                </span>
                {product.comparePrice && (
                  <span className="ml-3 text-xl text-gray-500 line-through">
                    Ksh {product.comparePrice.toLocaleString()}
                  </span>
                )}
                {product.comparePrice && (
                  <span className="ml-3 bg-red-100 text-red-800 text-sm font-semibold px-2 py-1 rounded">
                    Save {Math.round((1 - product.price / product.comparePrice) * 100)}%
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.quantity > 0 ? (
                <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  In Stock ({product.quantity} available)
                </div>
              ) : (
                <div className="inline-flex items-center bg-red-100 text-red-800 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                  Out of Stock
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Quantity</h3>
              <div className="flex items-center">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border rounded-l-lg flex items-center justify-center"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <div className="w-16 h-10 border-t border-b flex items-center justify-center">
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity(Math.min(product.quantity || 10, quantity + 1))}
                  className="w-10 h-10 border rounded-r-lg flex items-center justify-center"
                  disabled={quantity >= (product.quantity || 10)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.quantity === 0}
                className="flex-1 bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <FiShoppingCart className="mr-2" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.quantity === 0}
                className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
              <button className="p-3 border rounded-lg hover:bg-gray-50">
                <FiHeart />
              </button>
              <button className="p-3 border rounded-lg hover:bg-gray-50">
                <FiShare2 />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <FiTruck className="text-gray-400 mr-3" />
                <div>
                  <div className="font-medium">Free Delivery</div>
                  <div className="text-sm text-gray-600">On orders above Ksh 5,000</div>
                </div>
              </div>
              <div className="flex items-center">
                <FiShield className="text-gray-400 mr-3" />
                <div>
                  <div className="font-medium">100% Authentic</div>
                  <div className="text-sm text-gray-600">Guaranteed genuine</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="border-t px-8 py-6">
          <h3 className="text-lg font-semibold mb-4">Product Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Ingredients</h4>
              <p className="text-gray-600">
                {product.ingredients || 'High-quality, skin-friendly ingredients. Dermatologically tested.'}
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">How to Use</h4>
              <p className="text-gray-600">
                {product.usage || 'Apply as needed. For best results, use with complementary products from the same line.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;`
  },
  {
    path: 'src/pages/Cart.jsx',
    content: `import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      await updateCartItem(itemId, newQuantity);
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCart();
        toast.success('Cart cleared');
      } catch (error) {
        toast.error('Failed to clear cart');
      }
    }
  };

  const handleCheckout = () => {
    if (!cart?.items?.length) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  if (!cart?.items?.length) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <FiShoppingCart className="text-6xl text-gray-300 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">
          Looks like you haven't added any products to your cart yet.
        </p>
        <Link
          to="/products"
          className="inline-block bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-700"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
        <p className="text-gray-600">{cart.items.length} items in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {/* Cart Header */}
            <div className="px-6 py-4 bg-gray-50 border-b flex justify-between items-center">
              <h2 className="font-semibold">Items ({cart.items.length})</h2>
              <button
                onClick={handleClearCart}
                className="text-red-600 text-sm hover:text-red-700"
              >
                Clear Cart
              </button>
            </div>

            {/* Cart Items List */}
            <div className="divide-y">
              {cart.items.map((item) => (
                <div key={item._id} className="p-6">
                  <div className="flex">
                    {/* Product Image */}
                    <div className="w-24 h-24 flex-shrink-0">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200'}
                        alt={item.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="ml-6 flex-grow">
                      <div className="flex justify-between">
                        <div>
                          <Link
                            to={\`/products/\${item.product}\`}
                            className="font-semibold text-gray-900 hover:text-pink-600"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-gray-600 mt-1">
                            {item.brand || 'Premium Cosmetics'}
                          </p>
                          <p className="text-lg font-bold text-gray-900 mt-2">
                            Ksh {item.price?.toLocaleString()}
                          </p>
                        </div>

                        <button
                          onClick={() => handleRemoveItem(item._id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <FiTrash2 />
                        </button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border rounded-lg">
                          <button
                            onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center"
                            disabled={item.quantity <= 1}
                          >
                            <FiMinus />
                          </button>
                          <span className="w-12 text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center"
                          >
                            <FiPlus />
                          </button>
                        </div>

                        <div className="text-lg font-bold">
                          Ksh {(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">Ksh {cartTotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {cartTotal >= 5000 ? 'FREE' : 'Ksh 300'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">
                  Ksh {Math.round(cartTotal * 0.16).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>
                  Ksh {(
                    cartTotal + 
                    (cartTotal >= 5000 ? 0 : 300) + 
                    Math.round(cartTotal * 0.16)
                  ).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {cartTotal >= 5000 ? 'Free shipping applied!' : 'Add Ksh ' + (5000 - cartTotal).toLocaleString() + ' more for free shipping'}
              </p>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Proceed to Checkout'}
            </button>

            <div className="mt-6 text-center">
              <Link
                to="/products"
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Payment Methods */}
            <div className="mt-8 pt-6 border-t">
              <h3 className="font-medium mb-3">Payment Methods</h3>
              <div className="flex space-x-2">
                <div className="bg-gray-100 px-3 py-1 rounded text-sm">M-Pesa</div>
                <div className="bg-gray-100 px-3 py-1 rounded text-sm">Card</div>
                <div className="bg-gray-100 px-3 py-1 rounded text-sm">Bank</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;`
  },
  {
    path: 'src/pages/admin/Dashboard.jsx',
    content: `import React, { useState, useEffect } from 'react';
import { productsAPI, ordersAPI, usersAPI } from '../../api';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign } from 'react-icons/fi';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month');

  useEffect(() => {
    fetchStats();
  }, [timeRange]);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, usersRes] = await Promise.all([
        productsAPI.getStats(),
        ordersAPI.getOrders({ timeRange }),
        usersAPI.getStats()
      ]);

      const orders = ordersRes.data.data || [];
      const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);

      setStats({
        totalProducts: productsRes.data.data?.totalProducts || 0,
        totalOrders: orders.length,
        totalUsers: usersRes.data.data?.totalUsers || 0,
        totalRevenue
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const salesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [65000, 81000, 73000, 92000, 88000, 95000],
        backgroundColor: 'rgba(236, 72, 153, 0.5)',
        borderColor: 'rgb(236, 72, 153)',
        borderWidth: 2,
      },
    ],
  };

  const categoryData = {
    labels: ['Lipstick', 'Foundation', 'Mascara', 'Skincare', 'Perfume'],
    datasets: [
      {
        data: [25, 20, 15, 25, 15],
        backgroundColor: [
          'rgba(236, 72, 153, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(59, 130, 246, 0.7)',
          'rgba(34, 197, 94, 0.7)',
          'rgba(245, 158, 11, 0.7)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const statsCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: FiPackage,
      color: 'bg-pink-500',
      change: '+12%',
      trend: 'up'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: FiShoppingBag,
      color: 'bg-purple-500',
      change: '+24%',
      trend: 'up'
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: FiUsers,
      color: 'bg-blue-500',
      change: '+8%',
      trend: 'up'
    },
    {
      title: 'Total Revenue',
      value: `Ksh ${stats.totalRevenue.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'bg-green-500',
      change: '+18%',
      trend: 'up'
    },
    }
    }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Time Range Selector */}
      <div className="flex justify-end mb-6">
        <div className="flex space-x-2">
          {['day', 'week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={\`px-4 py-2 rounded-lg capitalize \${timeRange === range ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-700'}\`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                  <div className={\`flex items-center mt-2 text-sm \${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}\`}>
                    <span>{stat.change}</span>
                    <span className="ml-1">from last {timeRange}</span>
                  </div>
                </div>
                <div className={\`\${stat.color} p-3 rounded-full text-white\`}>
                  <Icon className="text-2xl" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Sales Overview</h2>
          <div className="h-64">
            <Bar
              data={salesData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function(value) {
                        return 'Ksh ' + value.toLocaleString();
                      }
                    }
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Categories Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Product Categories</h2>
          <div className="h-64">
            <Pie
              data={categoryData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right'
                  }
                }
              }}
            />
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-8 bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((_, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">#ORD{1000 + index}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">Customer {index + 1}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">2024-01-{10 + index}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    Ksh {(2500 + index * 500).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Delivered
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t text-center">
          <button className="text-pink-600 hover:text-pink-700 font-medium">
            View All Orders →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;`
  },
  {
    path: 'src/pages/Checkout.jsx',
    content: `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { FiCreditCard, FiSmartphone, FiHome } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  
  const [shippingInfo, setShippingInfo] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address?.street || '',
    city: user?.address?.city || '',
    postalCode: user?.address?.postalCode || '',
    country: user?.address?.country || 'Kenya'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    mpesaPhone: user?.phone || ''
  });

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear cart and show success
      await clearCart();
      
      // Generate order ID
      const orderId = 'ORD' + Date.now();
      
      toast.success('Order placed successfully!');
      navigate(\`/order-success/\${orderId}\`);
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const shippingCost = cartTotal >= 5000 ? 0 : 300;
  const tax = Math.round(cartTotal * 0.16);
  const total = cartTotal + shippingCost + tax;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={\`w-8 h-8 rounded-full flex items-center justify-center \${step >= 1 ? 'bg-pink-600 text-white' : 'bg-gray-200'}\`}>
              1
            </div>
            <div className="ml-2">
              <div className="text-sm font-medium">Shipping</div>
              <div className="text-xs text-gray-600">Address details</div>
            </div>
          </div>
          
          <div className="h-1 flex-1 mx-4 bg-gray-200">
            <div className={\`h-full \${step >= 2 ? 'bg-pink-600' : ''}\`}></div>
          </div>
          
          <div className="flex items-center">
            <div className={\`w-8 h-8 rounded-full flex items-center justify-center \${step >= 2 ? 'bg-pink-600 text-white' : 'bg-gray-200'}\`}>
              2
            </div>
            <div className="ml-2">
              <div className="text-sm font-medium">Payment</div>
              <div className="text-xs text-gray-600">Payment method</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {step === 1 ? (
            /* Shipping Form */
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
              
              <form onSubmit={handleShippingSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.firstName}
                      onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.lastName}
                      onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="+2547XXXXXXXX"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="Street address"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.postalCode}
                      onChange={(e) => setShippingInfo({...shippingInfo, postalCode: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country *
                    </label>
                    <input
                      type="text"
                      value="Kenya"
                      readOnly
                      className="w-full px-4 py-2 border rounded-lg bg-gray-50"
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    className="w-full bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-700"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Payment Form */
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-6">Payment Method</h2>
              
              {/* Payment Method Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <button
                  onClick={() => setPaymentMethod('mpesa')}
                  className={\`p-4 border-2 rounded-lg flex items-center \${paymentMethod === 'mpesa' ? 'border-pink-600 bg-pink-50' : 'border-gray-200'}\`}
                >
                  <FiSmartphone className="text-2xl mr-3" />
                  <div className="text-left">
                    <div className="font-medium">M-Pesa</div>
                    <div className="text-sm text-gray-600">Pay via mobile money</div>
                  </div>
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={\`p-4 border-2 rounded-lg flex items-center \${paymentMethod === 'card' ? 'border-pink-600 bg-pink-50' : 'border-gray-200'}\`}
                >
                  <FiCreditCard className="text-2xl mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Credit/Debit Card</div>
                    <div className="text-sm text-gray-600">Pay with card</div>
                  </div>
                </button>
              </div>

              {/* Payment Form */}
              <form onSubmit={handlePaymentSubmit}>
                {paymentMethod === 'mpesa' ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      M-Pesa Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={paymentInfo.mpesaPhone}
                      onChange={(e) => setPaymentInfo({...paymentInfo, mpesaPhone: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg mb-4"
                      placeholder="+2547XXXXXXXX"
                    />
                    <p className="text-sm text-gray-600 mb-4">
                      You will receive an M-Pesa prompt on this number to complete payment.
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        required
                        value={paymentInfo.cardNumber}
                        onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          required
                          value={paymentInfo.expiry}
                          onChange={(e) => setPaymentInfo({...paymentInfo, expiry: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          required
                          value={paymentInfo.cvv}
                          onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-700 disabled:opacity-50"
                  >
                    {loading ? 'Processing...' : 'Complete Order'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            {/* Order Items */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Items ({cart?.items?.length || 0})</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {cart?.items?.map((item) => (
                  <div key={item._id} className="flex">
                    <div className="w-12 h-12 flex-shrink-0">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100'}
                        alt={item.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <div className="ml-3 flex-grow">
                      <div className="font-medium text-sm line-clamp-1">{item.name}</div>
                      <div className="text-sm text-gray-600">
                        {item.quantity} × Ksh {item.price?.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-sm font-medium">
                      Ksh {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">Ksh {cartTotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shippingCost === 0 ? 'FREE' : `Ksh ${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (16%)</span>
                <span className="font-medium">Ksh {tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-3">
                <span>Total</span>
                <span>Ksh {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Shipping Info Preview */}
            {step === 2 && (
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-medium mb-3">Shipping to</h3>
                <div className="text-sm text-gray-600">
                  <div className="flex items-start">
                    <FiHome className="mr-2 mt-0.5" />
                    <div>
                      <div>{shippingInfo.firstName} {shippingInfo.lastName}</div>
                      <div>{shippingInfo.address}</div>
                      <div>{shippingInfo.city}, {shippingInfo.country}</div>
                      <div>{shippingInfo.phone}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;`
  },
  {
    path: 'src/pages/OrderSuccess.jsx',
    content: `import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiPackage, FiTruck, FiHome, FiShoppingBag } from 'react-icons/fi';
import toast from 'react-hot-toast';

const OrderSuccess = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching order details
    const fetchOrder = async () => {
      try {
        // In a real app, you would fetch order details from API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setOrderDetails({
          orderNumber: id || 'ORD123456',
          date: new Date().toLocaleDateString(),
          total: 7850,
          items: [
            {
              id: 1,
              name: 'Matte Lipstick - Ruby Red',
              quantity: 2,
              price: 1200,
              image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=100'
            },
            {
              id: 2,
              name: 'Liquid Foundation',
              quantity: 1,
              price: 2500,
              image: 'https://images.unsplash.com/photo-1611080621595-49d46f5f3cae?w=100'
            }
          ],
          shipping: {
            address: '123 Main Street, Nairobi',
            method: 'Standard Delivery',
            estimatedDelivery: '3-5 business days'
          },
          payment: {
            method: 'M-Pesa',
            status: 'Paid',
            transactionId: 'MPESA123456'
          }
        });
      } catch (error) {
        toast.error('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success Message */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-6">
          <FiCheckCircle className="text-4xl text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-xl text-gray-600 mb-2">
          Thank you for your purchase. Your order #{orderDetails.orderNumber} has been received.
        </p>
        <p className="text-gray-600">
          We've sent a confirmation email with order details.
        </p>
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <div className="p-8">
          {/* Order Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <div className="text-sm text-gray-600 mb-1">Order Number</div>
              <div className="font-bold text-lg">{orderDetails.orderNumber}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Date Placed</div>
              <div className="font-bold text-lg">{orderDetails.date}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Total Amount</div>
              <div className="font-bold text-lg">Ksh {orderDetails.total.toLocaleString()}</div>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Order Items</h3>
            <div className="space-y-4">
              {orderDetails.items.map((item) => (
                <div key={item.id} className="flex items-center">
                  <div className="w-16 h-16 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="ml-4 flex-grow">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-gray-600">
                      Quantity: {item.quantity}
                    </div>
                  </div>
                  <div className="text-lg font-bold">
                    Ksh {(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping & Payment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Shipping Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <FiTruck className="mr-2" />
                Shipping Information
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="font-medium mb-2">Delivery Address</div>
                <div className="text-gray-600 mb-3">{orderDetails.shipping.address}</div>
                <div className="font-medium mb-2">Shipping Method</div>
                <div className="text-gray-600 mb-3">{orderDetails.shipping.method}</div>
                <div className="font-medium mb-2">Estimated Delivery</div>
                <div className="text-gray-600">{orderDetails.shipping.estimatedDelivery}</div>
              </div>
            </div>

            {/* Payment Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <FiPackage className="mr-2" />
                Payment Information
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="font-medium mb-2">Payment Method</div>
                <div className="text-gray-600 mb-3">{orderDetails.payment.method}</div>
                <div className="font-medium mb-2">Payment Status</div>
                <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full mb-3">
                  <FiCheckCircle className="mr-1" />
                  {orderDetails.payment.status}
                </div>
                <div className="font-medium mb-2">Transaction ID</div>
                <div className="text-gray-600">{orderDetails.payment.transactionId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-8 mb-8">
        <h3 className="text-xl font-semibold mb-6 text-center">What's Next?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full shadow mb-4">
              <FiPackage className="text-xl text-pink-600" />
            </div>
            <div className="font-medium mb-2">Order Processing</div>
            <div className="text-sm text-gray-600">
              We'll prepare your order for shipping within 24 hours.
            </div>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full shadow mb-4">
              <FiTruck className="text-xl text-pink-600" />
            </div>
            <div className="font-medium mb-2">Shipping</div>
            <div className="text-sm text-gray-600">
              You'll receive tracking information once your order ships.
            </div>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full shadow mb-4">
              <FiCheckCircle className="text-xl text-pink-600" />
            </div>
            <div className="font-medium mb-2">Delivery</div>
            <div className="text-sm text-gray-600">
              Your order will arrive in {orderDetails.shipping.estimatedDelivery}.
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-700"
        >
          <FiHome className="mr-2" />
          Back to Home
        </Link>
        <Link
          to="/orders"
          className="inline-flex items-center justify-center border-2 border-pink-600 text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-pink-50"
        >
          <FiShoppingBag className="mr-2" />
          View All Orders
        </Link>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center justify-center border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50"
        >
          Print Receipt
        </button>
      </div>

      {/* Support Info */}
      <div className="mt-12 text-center text-gray-600">
        <p className="mb-2">Need help? Contact our support team at support@glowhub.com</p>
        <p>or call +254 700 000 000</p>
      </div>
    </div>
  );
};

export default OrderSuccess;`
  }
];



console.log('\n🎉 All files have been created successfully!');
console.log('\n📋 Next steps:');
console.log('1. Install dependencies: npm install');
console.log('2. Add API base URL to .env: VITE_API_URL=http://localhost:5000/api');
console.log('3. Start the development server: npm run dev');
console.log('\n🚀 Happy coding!');