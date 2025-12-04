import React, { useState, useEffect } from 'react';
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

export default Home;