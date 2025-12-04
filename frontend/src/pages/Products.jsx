import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI, categoriesAPI } from '../api';
import ProductCard from '../components/ProductCard';
import { FiFilter, FiGrid, FiList } from 'react-icons/fi';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
    view: 'grid'
  });

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        productsAPI.getProducts(filters),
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

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filters Sidebar */}
      <div className="lg:w-1/4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-6">
            <FiFilter className="mr-2" />
            <h3 className="text-lg font-semibold">Filters</h3>
          </div>

          <div className="space-y-6">
            {/* Categories */}
            <div>
              <h4 className="font-medium mb-3">Categories</h4>
              <div className="space-y-2">
                <button
                  onClick={() => handleFilterChange('category', '')}
                  className={`block text-left w-full px-3 py-2 rounded ${!filters.category ? 'bg-pink-100 text-pink-600' : 'hover:bg-gray-100'}`}
                >
                  All Categories
                </button>
                {categories.map(category => (
                  <button
                    key={category._id}
                    onClick={() => handleFilterChange('category', category._id)}
                    className={`block text-left w-full px-3 py-2 rounded ${filters.category === category._id ? 'bg-pink-100 text-pink-600' : 'hover:bg-gray-100'}`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="font-medium mb-3">Price Range</h4>
              <div className="space-y-3">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full px-3 py-2 border rounded"
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
            </div>

            {/* Sort */}
            <div>
              <h4 className="font-medium mb-3">Sort By</h4>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="w-full px-3 py-2 border rounded"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="lg:w-3/4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {products.length} Products Found
          </h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleFilterChange('view', 'grid')}
              className={`p-2 rounded ${filters.view === 'grid' ? 'bg-pink-100 text-pink-600' : 'text-gray-600'}`}
            >
              <FiGrid size={20} />
            </button>
            <button
              onClick={() => handleFilterChange('view', 'list')}
              className={`p-2 rounded ${filters.view === 'list' ? 'bg-pink-100 text-pink-600' : 'text-gray-600'}`}
            >
              <FiList size={20} />
            </button>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No products found matching your criteria.</p>
          </div>
        ) : (
          <div className={`grid gap-6 ${filters.view === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;