import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiTrendingUp, FiAlertCircle } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 452500,
    totalOrders: 128,
    totalProducts: 56,
    totalUsers: 89,
    pendingOrders: 12,
    lowStockProducts: 5
  });

  const [recentOrders, setRecentOrders] = useState([
    { id: 1, customer: 'John Doe', amount: 4500, status: 'delivered', date: '2024-01-15' },
    { id: 2, customer: 'Jane Smith', amount: 3200, status: 'processing', date: '2024-01-14' },
    { id: 3, customer: 'Bob Johnson', amount: 5600, status: 'pending', date: '2024-01-14' },
    { id: 4, customer: 'Alice Brown', amount: 2100, status: 'delivered', date: '2024-01-13' },
    { id: 5, customer: 'Charlie Wilson', amount: 3800, status: 'shipped', date: '2024-01-12' }
  ]);

  const [lowStockProducts, setLowStockProducts] = useState([
    { id: 1, name: 'Matte Lipstick - Ruby Red', stock: 3, threshold: 10 },
    { id: 2, name: 'Foundation - Natural Beige', stock: 5, threshold: 10 },
    { id: 3, name: 'Mascara - Volume Boost', stock: 2, threshold: 10 }
  ]);

  const statCards = [
    {
      title: 'Total Revenue',
      value: `Ksh ${stats.totalRevenue.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'green',
      change: '+12.5%'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders.toString(),
      icon: FiShoppingBag,
      color: 'blue',
      change: '+8.2%'
    },
    {
      title: 'Total Products',
      value: stats.totalProducts.toString(),
      icon: FiPackage,
      color: 'purple',
      change: '+5.1%'
    },
    {
      title: 'Total Customers',
      value: stats.totalUsers.toString(),
      icon: FiUsers,
      color: 'pink',
      change: '+15.3%'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, Admin!</h1>
        <p className="opacity-90">Here's what's happening with your store today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${card.color}-100`}>
                  <Icon className={`text-${card.color}-600 text-xl`} />
                </div>
                <div className={`text-${card.color}-600 text-sm font-semibold`}>
                  {card.change}
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium mb-1">{card.title}</h3>
              <div className="text-2xl font-bold text-gray-900">{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Recent Orders</h2>
              <Link to="/admin/orders" className="text-pink-600 hover:text-pink-700 text-sm">
                View All
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                      <div className="text-sm text-gray-500">{order.date}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      Ksh {order.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex items-center">
              <FiAlertCircle className="text-red-500 mr-2" />
              <h2 className="text-lg font-semibold">Low Stock Products</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {lowStockProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-red-600">
                      Only {product.stock} units left
                    </div>
                  </div>
                  <Link
                    to={`/admin/products/${product.id}`}
                    className="text-pink-600 hover:text-pink-700 text-sm font-medium"
                  >
                    Restock
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                to="/admin/products?filter=low-stock"
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                View All Low Stock Products
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Pending Orders</h3>
          <div className="text-3xl font-bold text-gray-900">{stats.pendingOrders}</div>
          <div className="text-sm text-gray-500 mt-2">Require attention</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Average Order Value</h3>
          <div className="text-3xl font-bold text-gray-900">
            Ksh {(stats.totalRevenue / stats.totalOrders).toFixed(0)}
          </div>
          <div className="text-sm text-gray-500 mt-2">Per customer</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Conversion Rate</h3>
          <div className="text-3xl font-bold text-gray-900">4.2%</div>
          <div className="flex items-center text-green-600 mt-2">
            <FiTrendingUp className="mr-1" />
            <span className="text-sm">+0.3% from last month</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;