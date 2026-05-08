'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import Navbar from '@/components/Navbar';
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit,
  Trash2,
} from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (user?.role !== 'ADMIN') {
      router.push('/');
      return;
    }

    // TODO: Fetch stats from API
    setTimeout(() => {
      setStats({
        totalRevenue: 15750000,
        totalOrders: 45,
        totalProducts: 12,
        totalUsers: 128,
      });
      setLoading(false);
    }, 500);
  }, [isAuthenticated, user, router]);

  if (!user || user.role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Quản Trị Hệ Thống</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Chào mừng quay trở lại, {user.fullName}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Đang tải...</p>
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Revenue */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="flex items-center text-sm text-green-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +12.5%
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">
                  {stats.totalRevenue.toLocaleString('vi-VN')}đ
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Doanh thu</p>
              </div>

              {/* Orders */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="flex items-center text-sm text-blue-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +8.2%
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stats.totalOrders}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Đơn hàng</p>
              </div>

              {/* Products */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="flex items-center text-sm text-gray-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +2
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stats.totalProducts}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Sản phẩm</p>
              </div>

              {/* Users */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <span className="flex items-center text-sm text-orange-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +15
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stats.totalUsers}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Người dùng</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <button
                onClick={() => router.push('/admin/products')}
                className="card p-6 hover:shadow-lg transition-shadow text-left"
              >
                <Package className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="text-lg font-bold mb-2">Quản lý sản phẩm</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Thêm, sửa, xóa sản phẩm
                </p>
              </button>

              <button
                onClick={() => router.push('/admin/orders')}
                className="card p-6 hover:shadow-lg transition-shadow text-left"
              >
                <ShoppingCart className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="text-lg font-bold mb-2">Quản lý đơn hàng</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Xem và xử lý đơn hàng
                </p>
              </button>

              <button
                onClick={() => router.push('/admin/users')}
                className="card p-6 hover:shadow-lg transition-shadow text-left"
              >
                <Users className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="text-lg font-bold mb-2">Quản lý người dùng</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Xem danh sách người dùng
                </p>
              </button>
            </div>

            {/* Recent Orders */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Đơn Hàng Gần Đây</h2>
                <button
                  onClick={() => router.push('/admin/orders')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Xem tất cả →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium">Mã đơn</th>
                      <th className="text-left py-3 px-4 font-medium">Khách hàng</th>
                      <th className="text-left py-3 px-4 font-medium">Tổng tiền</th>
                      <th className="text-left py-3 px-4 font-medium">Trạng thái</th>
                      <th className="text-left py-3 px-4 font-medium">Ngày đặt</th>
                      <th className="text-right py-3 px-4 font-medium">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-medium">AQF00{i}</td>
                        <td className="py-3 px-4">Nguyễn Văn A</td>
                        <td className="py-3 px-4">{(Math.random() * 1000000).toFixed(0).toLocaleString('vi-VN')}đ</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 rounded text-sm">
                            Đã giao
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date().toLocaleDateString('vi-VN')}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-end space-x-2">
                            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
