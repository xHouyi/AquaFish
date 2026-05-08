'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import Navbar from '@/components/Navbar';
import { Search, SlidersHorizontal } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice?: number;
  images: string[];
  stock: number;
  averageRating?: number;
  reviewCount?: number;
  category?: {
    name: string;
    slug: string;
  };
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get('category');
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');

  useEffect(() => {
    fetchProducts();
  }, [search, sortBy, categoryFilter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        search: search,
        sortBy: sortBy,
        sortOrder: 'desc',
      });
      
      if (categoryFilter) {
        params.append('category', categoryFilter);
      }
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/products?${params}`);
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (slug: string | null) => {
    const categories: Record<string, string> = {
      'ca-neon': 'Cá Neon',
      'ca-chuot': 'Cá Chuột',
      'combo-ca': 'Combo Cá & Tép',
      'ca-canh-tong-hop': 'Cá Cảnh Tổng Hợp',
      'be-kinh': 'Bể Kính',
      'thuc-an-ca': 'Thức Ăn Cá',
    };
    return slug ? categories[slug] || 'Tất cả sản phẩm' : 'Tất cả sản phẩm';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Main Content */}
      <div className="container-custom py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{getCategoryName(categoryFilter)}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {categoryFilter 
              ? `Danh sách sản phẩm ${getCategoryName(categoryFilter).toLowerCase()}`
              : 'Khám phá bộ sưu tập cá cảnh và phụ kiện thủy sinh của chúng tôi'
            }
          </p>
          {categoryFilter && (
            <Link
              href="/products"
              className="inline-block mt-2 text-primary-600 hover:text-primary-700 text-sm"
            >
              ← Xem tất cả sản phẩm
            </Link>
          )}
        </div>

        {/* Filters & Search */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Sort */}
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary-500 focus:outline-none transition-colors"
            >
              <option value="createdAt">Mới nhất</option>
              <option value="price">Giá tăng dần</option>
              <option value="soldCount">Bán chạy</option>
              <option value="viewCount">Xem nhiều</option>
            </select>
            
            <button className="btn btn-outline px-4">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card p-4">
                <div className="skeleton h-48 mb-4"></div>
                <div className="skeleton h-4 w-3/4 mb-2"></div>
                <div className="skeleton h-4 w-1/2"></div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Không tìm thấy sản phẩm nào
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
