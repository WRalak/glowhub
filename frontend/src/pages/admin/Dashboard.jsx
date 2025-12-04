import { useState, useEffect } from 'react'
import { useQuery } from 'react-query'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import { dashboardAPI } from '../../api/dashboard'
import { productAPI } from '../../api/products'
import { orderAPI } from '../../api/orders'
import StatCard from '../../components/admin/StatCard'
import RecentOrders from '../../components/admin/RecentOrders'
import LowStockProducts from '../../components/admin/LowStockProducts'

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [lowStockProducts, setLowStockProducts] = useState([])

  // Fetch dashboard stats
  const { data: statsData } = useQuery(
    'dashboard-stats',
    () => dashboardAPI.getStats(),
    {
      onSuccess: (data) => setStats(data.data)
    }
  )

  // Fetch recent orders
  const { data: ordersData } = useQuery(
    'recent-orders',
    () => orderAPI.getOrders({ limit: 5 }),
    {
      onSuccess: (data) => setRecentOrders(data.data)
    }
  )

  // Fetch low stock products
  const { data: lowStockData } = useQuery(
    'low-stock-products',
    () => productAPI.getLowStockProducts(),
    {
      onSuccess: (data) => setLowStockProducts(data.data)
    }
  )

  // Sales chart data
  const salesChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Sales (Ksh)',
        data: [120000, 190000, 150000, 180000, 220000, 250000],
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        tension: 0.4,
      }
    ]
  }

  // Revenue chart data
  const revenueChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Revenue',
        data: [45000, 52000, 48000, 61000],
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
      }
    ]
  }

  // Category distribution data
  const categoryData = {
    labels: ['Skincare', 'Makeup', 'Haircare', 'Fragrances'],
    datasets: [
      {
        data: [30, 25, 20, 25],
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderWidth: 1,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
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
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`Ksh ${stats.totalRevenue?.toLocaleString() || '0'}`}
          change="+12.5%"
          icon="dollar"
          color="green"
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders?.toLocaleString() || '0'}
          change="+8.2%"
          icon="shopping-bag"
          color="blue"
        />
        <StatCard
          title="Total Products"
          value={stats.totalProducts?.toLocaleString() || '0'}
          change="+5.1%"
          icon="package"
          color="purple"
        />
        <StatCard
          title="Total Customers"
          value={stats.totalUsers?.toLocaleString() || '0'}
          change="+15.3%"
          icon="users"
          color="pink"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Sales Overview</h3>
          <Line data={salesChartData} options={chartOptions} />
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue by Week</h3>
          <Bar data={revenueChartData} options={chartOptions} />
        </div>
      </div>

      {/* Recent Orders & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders orders={recentOrders} />
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Category Distribution</h3>
          <div className="h-64">
            <Doughnut data={categoryData} />
          </div>
        </div>
      </div>

      {/* Low Stock Products */}
      <LowStockProducts products={lowStockProducts} />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold text-gray-700 mb-2">Average Order Value</h4>
          <p className="text-2xl font-bold text-gray-900">
            Ksh {stats.averageOrderValue?.toFixed(2) || '0.00'}
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold text-gray-700 mb-2">Conversion Rate</h4>
          <p className="text-2xl font-bold text-gray-900">
            {stats.conversionRate?.toFixed(1) || '0'}%
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold text-gray-700 mb-2">Pending Orders</h4>
          <p className="text-2xl font-bold text-gray-900">
            {stats.pendingOrders || '0'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard