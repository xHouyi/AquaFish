'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import {
  Fish,
  Droplets,
  Sparkles,
  ShoppingCart,
  Star,
  TrendingUp,
  Award,
  Shield,
  Truck,
  HeadphonesIcon,
  ArrowRight,
  Search,
} from 'lucide-react';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Header/Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-secondary-600/10"></div>
        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-100 dark:bg-primary-900 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                  Chào mừng đến với AquaFish
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Thế Giới Cá Cảnh
                <span className="block gradient-text">Đẳng Cấp & Chuyên Nghiệp</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Khám phá bộ sưu tập cá cảnh đa dạng, phụ kiện thủy sinh cao cấp và dịch vụ tư vấn chuyên nghiệp. Biến không gian sống của bạn thành thiên đường dưới nước.
              </p>

              {/* Search Bar */}
              <div className="flex gap-2 mb-8">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm cá cảnh, phụ kiện..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary-500 focus:outline-none transition-colors"
                  />
                </div>
                <button className="btn btn-primary px-8">
                  Tìm kiếm
                </button>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/products" className="btn btn-primary px-8 py-3 text-lg">
                  Khám phá ngay
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/contact" className="btn btn-outline px-8 py-3 text-lg">
                  Tư vấn miễn phí
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1520990269108-4f2d8b1a0f5d"
                  alt="Aquarium"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 card p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">1000+</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Khách hàng</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -top-6 -right-6 card p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">4.9/5</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Đánh giá</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: 'Chất lượng đảm bảo',
                description: 'Cá khỏe mạnh, nguồn gốc rõ ràng',
                color: 'text-green-600',
                bg: 'bg-green-100 dark:bg-green-900',
              },
              {
                icon: Truck,
                title: 'Giao hàng nhanh',
                description: 'Miễn phí ship đơn từ 500k',
                color: 'text-blue-600',
                bg: 'bg-blue-100 dark:bg-blue-900',
              },
              {
                icon: HeadphonesIcon,
                title: 'Hỗ trợ 24/7',
                description: 'Tư vấn nhiệt tình, chuyên nghiệp',
                color: 'text-purple-600',
                bg: 'bg-purple-100 dark:bg-purple-900',
              },
              {
                icon: Award,
                title: 'Uy tín hàng đầu',
                description: '5 năm kinh nghiệm trong ngành',
                color: 'text-orange-600',
                bg: 'bg-orange-100 dark:bg-orange-900',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`w-14 h-14 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Danh Mục Sản Phẩm</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Khám phá các danh mục sản phẩm đa dạng của chúng tôi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Cá Cảnh',
                slug: 'ca-canh',
                image: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00',
                count: 150,
              },
              {
                name: 'Hồ Cá & Bể Cá',
                slug: 'ho-ca',
                image: 'https://images.unsplash.com/photo-1520990269108-4f2d8b1a0f5d',
                count: 45,
              },
              {
                name: 'Phụ Kiện Thủy Sinh',
                slug: 'phu-kien',
                image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5',
                count: 200,
              },
              {
                name: 'Thức Ăn Cá',
                slug: 'thuc-an-ca',
                image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f',
                count: 80,
              },
              {
                name: 'Cây Thủy Sinh',
                slug: 'cay-thuy-sinh',
                image: 'https://images.unsplash.com/photo-1497671954146-59a89ff626ff',
                count: 120,
              },
              {
                name: 'Thuốc Chăm Sóc',
                slug: 'thuoc-cham-soc',
                image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88',
                count: 60,
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/products?category=${category.slug}`}
                  className="group block card overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-200">{category.count} sản phẩm</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Bắt đầu hành trình thủy sinh của bạn ngay hôm nay
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Nhận tư vấn miễn phí từ chuyên gia và ưu đãi đặc biệt cho khách hàng mới
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Đăng ký ngay
              </Link>
              <Link href="/contact" className="btn border-2 border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
                Liên hệ tư vấn
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <Fish className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">AquaFish</span>
              </div>
              <p className="text-gray-400 mb-4">
                Chuyên cung cấp cá cảnh và phụ kiện thủy sinh chất lượng cao
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Sản phẩm</h3>
              <ul className="space-y-2">
                <li><Link href="/products" className="hover:text-primary-400 transition-colors">Cá cảnh</Link></li>
                <li><Link href="/products" className="hover:text-primary-400 transition-colors">Hồ cá</Link></li>
                <li><Link href="/products" className="hover:text-primary-400 transition-colors">Phụ kiện</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Hỗ trợ</h3>
              <ul className="space-y-2">
                <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Liên hệ</Link></li>
                <li><Link href="/blog" className="hover:text-primary-400 transition-colors">Blog</Link></li>
                <li><Link href="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Liên hệ</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: support@aquafish.com</li>
                <li>Hotline: 1900-xxxx</li>
                <li>Địa chỉ: TP. Hồ Chí Minh</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AquaFish. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
