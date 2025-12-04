import React from 'react';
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

export default Layout;