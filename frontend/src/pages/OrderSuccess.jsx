import React, { useEffect, useState } from 'react';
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

export default OrderSuccess;