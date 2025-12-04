import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../contexts/CartContext';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: 'Matte Lipstick - Ruby Red',
      brand: 'Maybelline',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400',
      inStock: true
    },
    {
      id: 2,
      name: 'Liquid Foundation - Natural Beige',
      brand: 'L\'Oreal',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1611080621595-49d46f5f3cae?w=400',
      inStock: true
    },
    {
      id: 3,
      name: 'Volume Boost Mascara',
      brand: 'MAC',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
      inStock: false
    }
  ]);

  const handleRemoveItem = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
    toast.success('Removed from wishlist');
  };

  const handleAddToCart = (item) => {
    if (!item.inStock) {
      toast.error('Product is out of stock');
      return;
    }
    
    const product = {
      _id: item.id,
      name: item.name,
      price: item.price,
      images: [{ url: item.image }]
    };
    
    addToCart(product, 1);
    toast.success('Added to cart!');
  };

  const handleAddAllToCart = () => {
    const inStockItems = wishlistItems.filter(item => item.inStock);
    
    if (inStockItems.length === 0) {
      toast.error('No items in stock to add to cart');
      return;
    }
    
    inStockItems.forEach(item => {
      const product = {
        _id: item.id,
        name: item.name,
        price: item.price,
        images: [{ url: item.image }]
      };
      addToCart(product, 1);
    });
    
    toast.success(`Added ${inStockItems.length} items to cart!`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <p className="text-gray-600">Save your favorite products for later</p>
        </div>
        
        {wishlistItems.length > 0 && (
          <button
            onClick={handleAddAllToCart}
            className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700"
          >
            Add All to Cart
          </button>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <FiHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-600 mb-6">
            Save products you love by clicking the heart icon
          </p>
          <Link
            to="/products"
            className="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow overflow-hidden group">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiTrash2 className="text-red-600" />
                  </button>
                  {!item.inStock && (
                    <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded">
                      Out of Stock
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="mb-2">
                    <span className="text-xs text-gray-500 uppercase">{item.brand}</span>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h3>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-bold text-gray-900">
                      Ksh {item.price.toLocaleString()}
                    </span>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.inStock}
                        className="bg-pink-600 text-white p-2 rounded-lg hover:bg-pink-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        title={item.inStock ? 'Add to cart' : 'Out of stock'}
                      >
                        <FiShoppingCart />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              {wishlistItems.length} items in your wishlist
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;