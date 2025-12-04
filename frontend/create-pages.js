import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pages = [
  {
    name: 'Products',
    content: `import React, { useState, useEffect } from 'react';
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
                  className={\`block text-left w-full px-3 py-2 rounded \${!filters.category ? 'bg-pink-100 text-pink-600' : 'hover:bg-gray-100'}\`}
                >
                  All Categories
                </button>
                {categories.map(category => (
                  <button
                    key={category._id}
                    onClick={() => handleFilterChange('category', category._id)}
                    className={\`block text-left w-full px-3 py-2 rounded \${filters.category === category._id ? 'bg-pink-100 text-pink-600' : 'hover:bg-gray-100'}\`}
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
              className={\`p-2 rounded \${filters.view === 'grid' ? 'bg-pink-100 text-pink-600' : 'text-gray-600'}\`}
            >
              <FiGrid size={20} />
            </button>
            <button
              onClick={() => handleFilterChange('view', 'list')}
              className={\`p-2 rounded \${filters.view === 'list' ? 'bg-pink-100 text-pink-600' : 'text-gray-600'}\`}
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
          <div className={\`grid gap-6 \${filters.view === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}\`}>
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;`
  },
  {
    name: 'ProductDetails',
    content: `import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productsAPI } from '../api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { FiShoppingCart, FiHeart, FiShare2, FiTruck, FiShield } from 'react-icons/fi';

const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const response = await productsAPI.getProduct(slug);
      setProduct(response.data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Product not found');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }
    
    if (quantity > product.quantity) {
      toast.error('Quantity exceeds available stock');
      return;
    }
    
    addToCart(product, quantity);
    toast.success('Added to cart!');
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
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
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
          
          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={\`flex-shrink-0 w-20 h-20 rounded border-2 \${selectedImage === index ? 'border-pink-600' : 'border-transparent'}\`}
                >
                  <img
                    src={image.url}
                    alt={\`\${product.name} \${index + 1}\`}
                    className="w-full h-full object-cover rounded"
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={\`w-5 h-5 \${i < Math.floor(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}\`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-gray-600">
                ({product.numReviews || 0} reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center">
              <span className="text-4xl font-bold text-gray-900">
                Ksh {product.price?.toLocaleString()}
              </span>
              {product.comparePrice && (
                <span className="ml-4 text-xl text-gray-500 line-through">
                  Ksh {product.comparePrice.toLocaleString()}
                </span>
              )}
            </div>
            <div className={\`inline-block mt-2 px-3 py-1 rounded text-sm \${product.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}\`}>
              {product.quantity > 0 ? \`\${product.quantity} in stock\` : 'Out of stock'}
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
          </div>

          {/* Quantity & Add to Cart */}
          {product.quantity > 0 && (
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-2">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-700 flex items-center justify-center"
                >
                  <FiShoppingCart className="mr-2" />
                  Add to Cart
                </button>

                <button className="p-3 border rounded-lg hover:bg-gray-50">
                  <FiHeart />
                </button>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-center text-gray-600">
              <FiTruck className="mr-3" />
              <span>Free delivery on orders over Ksh 2,000</span>
            </div>
            <div className="flex items-center text-gray-600">
              <FiShield className="mr-3" />
              <span>Secure payment with M-Pesa & Card</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;`
  },
  {
    name: 'Cart',
    content: `import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart, clearCart, cartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to view your cart');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateCartItem(itemId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (!cart?.items?.length) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  if (!isAuthenticated || !cart) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="text-center py-12">
        <FiShoppingBag className="text-6xl text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add some products to your cart to continue shopping</p>
        <Link
          to="/products"
          className="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            {cart.items.map((item) => (
              <div key={item._id} className="p-6 border-b last:border-b-0">
                <div className="flex items-center">
                  {/* Product Image */}
                  <div className="w-24 h-24 flex-shrink-0">
                    <img
                      src={item.product?.images?.[0]?.url || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200'}
                      alt={item.product?.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="ml-6 flex-grow">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{item.product?.name}</h3>
                        <p className="text-gray-600 text-sm">{item.product?.brand}</p>
                        <p className="text-gray-800 font-bold mt-2">
                          Ksh {item.price?.toLocaleString()} each
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">
                          Ksh {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                          className="p-1 rounded-full hover:bg-gray-100"
                        >
                          <FiMinus />
                        </button>
                        <span className="w-12 text-center">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                          className="p-1 rounded-full hover:bg-gray-100"
                        >
                          <FiPlus />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart Button */}
            <div className="p-6">
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 flex items-center"
              >
                <FiTrash2 className="mr-2" />
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-6">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">Ksh {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Ksh {cartTotal >= 2000 ? '0' : '300'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">Ksh {(cartTotal * 0.16).toLocaleString()}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>
                    Ksh {(cartTotal + (cartTotal >= 2000 ? 0 : 300) + (cartTotal * 0.16)).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center text-green-600 mb-2">
                <FiShoppingBag className="mr-2" />
                {cartTotal >= 2000 ? (
                  <span className="font-semibold">You qualify for free shipping!</span>
                ) : (
                  <span>Add Ksh {(2000 - cartTotal).toLocaleString()} more for free shipping</span>
                )}
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Proceed to Checkout'}
            </button>

            <Link
              to="/products"
              className="block text-center mt-4 text-pink-600 hover:text-pink-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;`
  },
  {
    name: 'Checkout',
    content: `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { ordersAPI } from '../api';
import { FiCreditCard, FiSmartphone, FiUser, FiMapPin, FiPhone } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [shippingAddress, setShippingAddress] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    postalCode: '',
    deliveryInstructions: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        orderItems: cart.items.map(item => ({
          product: item.product._id,
          name: item.product.name,
          image: item.product.images?.[0]?.url,
          price: item.price,
          quantity: item.quantity
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice: cartTotal,
        taxPrice: cartTotal * 0.16,
        shippingPrice: cartTotal >= 2000 ? 0 : 300,
        totalPrice: cartTotal + (cartTotal >= 2000 ? 0 : 300) + (cartTotal * 0.16)
      };

      const response = await ordersAPI.createOrder(orderData);
      
      if (paymentMethod === 'mpesa') {
        // Simulate M-Pesa payment
        toast.success('M-Pesa payment request sent to your phone');
        setTimeout(() => {
          toast.success('Payment confirmed!');
          clearCart();
          navigate(\`/order-success/\${response.data.data._id}\`);
        }, 3000);
      } else {
        // For card payments, you would redirect to payment gateway
        toast.success('Order placed successfully!');
        clearCart();
        navigate(\`/order-success/\${response.data.data._id}\`);
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = cartTotal + (cartTotal >= 2000 ? 0 : 300) + (cartTotal * 0.16);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Shipping & Payment */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-6">
                <FiMapPin className="text-xl text-pink-600 mr-3" />
                <h2 className="text-xl font-bold">Shipping Address</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiUser className="inline mr-2" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={shippingAddress.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiPhone className="inline mr-2" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={shippingAddress.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="+2547XXXXXXXX"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={shippingAddress.street}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="1234 Main St"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={shippingAddress.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Nairobi"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    value={shippingAddress.postalCode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="00100"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    name="deliveryInstructions"
                    value={shippingAddress.deliveryInstructions}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="E.g., Leave at gate, call before delivery, etc."
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-6">
                <FiCreditCard className="text-xl text-pink-600 mr-3" />
                <h2 className="text-xl font-bold">Payment Method</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="mpesa"
                    name="paymentMethod"
                    value="mpesa"
                    checked={paymentMethod === 'mpesa'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <label htmlFor="mpesa" className="flex items-center cursor-pointer">
                    <FiSmartphone className="mr-3 text-green-600 text-xl" />
                    <div>
                      <div className="font-medium">M-Pesa</div>
                      <div className="text-sm text-gray-600">Pay via M-Pesa STK Push</div>
                    </div>
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="card"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <label htmlFor="card" className="flex items-center cursor-pointer">
                    <FiCreditCard className="mr-3 text-blue-600 text-xl" />
                    <div>
                      <div className="font-medium">Credit/Debit Card</div>
                      <div className="text-sm text-gray-600">Pay with Visa, MasterCard, or Amex</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              {/* Order Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cart.items.map((item) => (
                  <div key={item._id} className="flex items-center">
                    <div className="w-16 h-16 flex-shrink-0">
                      <img
                        src={item.product?.images?.[0]?.url || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200'}
                        alt={item.product?.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <div className="ml-4 flex-grow">
                      <h4 className="font-medium text-sm">{item.product?.name}</h4>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Qty: {item.quantity}</span>
                        <span>Ksh {(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Order Totals */}
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>Ksh {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>{cartTotal >= 2000 ? 'FREE' : 'Ksh 300'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (16%)</span>
                  <span>Ksh {(cartTotal * 0.16).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Total</span>
                  <span>Ksh {totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                disabled={loading || !cart.items.length}
                className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {loading ? 'Processing...' : \`Place Order (\${paymentMethod === 'mpesa' ? 'Pay with M-Pesa' : 'Pay with Card'})\`}
              </button>
              
              <p className="text-xs text-gray-500 mt-4 text-center">
                By placing your order, you agree to our Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;`
  },
  {
    name: 'OrderSuccess',
    content: `import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ordersAPI } from '../api';
import { FiCheckCircle, FiPackage, FiTruck, FiHome, FiShoppingBag } from 'react-icons/fi';
import toast from 'react-hot-toast';

const OrderSuccess = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await ordersAPI.getOrder(orderId);
      setOrder(response.data.data);
    } catch (error) {
      toast.error('Order not found');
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

  if (!order) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
        <Link
          to="/"
          className="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <FiCheckCircle className="text-4xl text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600">
          Thank you for your order. We've sent a confirmation email to {order.user?.email}
        </p>
        <p className="text-lg font-semibold text-pink-600 mt-2">
          Order #: {order.orderNumber}
        </p>
      </div>

      {/* Order Timeline */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold mb-6">Order Status</h2>
        <div className="flex items-center justify-between mb-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <FiCheckCircle className="text-pink-600 text-xl" />
            </div>
            <span className="text-sm font-medium">Order Placed</span>
            <div className="text-xs text-gray-500">Today</div>
          </div>
          
          <div className="flex-grow h-1 bg-gray-200 mx-4"></div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <FiPackage className="text-gray-400 text-xl" />
            </div>
            <span className="text-sm font-medium text-gray-500">Processing</span>
          </div>
          
          <div className="flex-grow h-1 bg-gray-200 mx-4"></div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <FiTruck className="text-gray-400 text-xl" />
            </div>
            <span className="text-sm font-medium text-gray-500">Shipped</span>
          </div>
          
          <div className="flex-grow h-1 bg-gray-200 mx-4"></div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <FiCheckCircle className="text-gray-400 text-xl" />
            </div>
            <span className="text-sm font-medium text-gray-500">Delivered</span>
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Shipping Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold mb-4">Shipping Information</h3>
          <div className="space-y-2">
            <p><strong>Name:</strong> {order.shippingAddress?.name}</p>
            <p><strong>Phone:</strong> {order.shippingAddress?.phone}</p>
            <p><strong>Address:</strong> {order.shippingAddress?.street}</p>
            <p><strong>City:</strong> {order.shippingAddress?.city}</p>
            {order.shippingAddress?.postalCode && (
              <p><strong>Postal Code:</strong> {order.shippingAddress.postalCode}</p>
            )}
            {order.shippingAddress?.deliveryInstructions && (
              <p><strong>Instructions:</strong> {order.shippingAddress.deliveryInstructions}</p>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold mb-4">Order Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>Ksh {order.itemsPrice?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>Ksh {order.shippingPrice?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>Ksh {order.taxPrice?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-3">
              <span>Total:</span>
              <span>Ksh {order.totalPrice?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Method:</span>
              <span className="capitalize">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span>Order Status:</span>
              <span className="capitalize">{order.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h3 className="text-lg font-bold mb-4">Order Items</h3>
        <div className="space-y-4">
          {order.orderItems?.map((item, index) => (
            <div key={index} className="flex items-center p-4 border rounded-lg">
              <div className="w-16 h-16 flex-shrink-0">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200'}
                  alt={item.name}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="ml-4 flex-grow">
                <h4 className="font-semibold">{item.name}</h4>
                <div className="flex justify-between mt-2">
                  <span>Quantity: {item.quantity}</span>
                  <span className="font-bold">Ksh {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/orders"
          className="inline-flex items-center justify-center bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700"
        >
          <FiShoppingBag className="mr-2" />
          View All Orders
        </Link>
        <Link
          to="/"
          className="inline-flex items-center justify-center bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300"
        >
          <FiHome className="mr-2" />
          Continue Shopping
        </Link>
      </div>

      {/* Support Message */}
      <div className="mt-8 text-center text-gray-600">
        <p>Questions about your order? Contact our support team at support@glowhub.com</p>
      </div>
    </div>
  );
};

export default OrderSuccess;`
  }
];

// Create pages directory if it doesn't exist
const pagesDir = join(__dirname, 'src/pages');
if (!existsSync(pagesDir)) {
  mkdirSync(pagesDir, { recursive: true });
}

// Create each page file
pages.forEach(page => {
  const filePath = join(pagesDir, `${page.name}.jsx`);
  writeFileSync(filePath, page.content);
  console.log(`✅ Created: ${filePath}`);
});

console.log('\n🎉 All pages created successfully!');