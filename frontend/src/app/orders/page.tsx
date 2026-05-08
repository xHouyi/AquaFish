'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import Navbar from '@/components/Navbar';
import { Package, Clock, CheckCircle, XCircle, Truck, Eye } from 'lucide-react';

interface Order {
  id: string;
  orderCode: string;
  total: number;
  status: string;
  createdAt: string;
  items: number;
}

export default function OrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // TODO: Fetch orders from API
    // Mock data for now
    setTimeout(() => {
      setOrders([
        {
          id: '1',
          orderCode: 'AQF001',
          total: 450000,
          status: 'DELIVERED',
          createdAt: '2024-01-15',
          items: 3,
        },
        {
          id: '2',
          orderCode: 'AQF002',
          total: 280000,
          status: 'SHIPPING',
          createdAt: '2024-01-20',
          items: 2,
        },
        {
          id: '3',
          orderCode: 'AQF003',
          total: 150000,
          status: 'PENDING',
          createdAt: '2024-01-22',
          items: 1,
        },
      ]);
      setLoading(false);
    }, 500);
  }, [isAuthenticated, router]);

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
      PENDING: {
        label: 'Chờ xác nhận',
        color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
        icon: Clock,
      },
      CONFIRMED: {
        label: 'Đã xác nhận',
        color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
        icon: CheckCircle,
      },
      SHIPPING: {
        label: 'Đang giao',
        color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
        icon: Truck,
      },
      DELIVERED: {
        label: 'Đã giao',
        color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
        icon: CheckCircle,
      },
      CANCELLED: {
        label: 'Đã hủy',
        color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
        icon: XCircle,
      },
    };

    const config = statusConfig[status] || statusConfig.PENDING;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        <Icon className="w-4 h-4 mr-1" />
        {config.label}
      </span>
    );
  };

  const filteredOrders = filter === 'ALL' 
    ? orders 
    : orders.filter(order => order.status === filter);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="container-custom py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Đơn Hàng Của Tôi</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Theo dõi và quản lý đơn hàng của bạn
            </p>
          </div>

          {/* Filters */}
          <div className="card p-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {['ALL', 'PENDING', 'CONFIRMED', 'SHIPPING', 'DELIVERED', 'CANCELLED'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === status
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {status === 'ALL' ? 'Tất cả' : getStatusBadge(status).props.children[1]}
                </button>
              ))}
            </div>
          </div>

          {/* Orders List */}
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Đang tải...</p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="card p-12 text-center">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Chưa có đơn hàng</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Bạn chưa có đơn hàng nào. Hãy khám phá sản phẩm của chúng tôi!
              </p>
              <button
                onClick={() => router.push('/products')}
                className="btn btn-primary"
              >
                Mua sắm ngay
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div key={order.id} className="card p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold">#{order.orderCode}</h3>
                        {getStatusBadge(order.status)}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>Ngày đặt: {new Date(order.createdAt).toLocaleDateString('vi-VN')}</p>
                        <p>Số lượng: {order.items} sản phẩm</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Tổng tiền</p>
                        <p className="text-2xl font-bold text-primary-600">
                          {order.total.toLocaleString('vi-VN')}đ
                        </p>
                      </div>
                      <button
                        onClick={() => router.push(`/orders/${order.id}`)}
                        className="btn btn-outline"
                      >
                        <Eye className="w-5 h-5 mr-2" />
                        Chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
