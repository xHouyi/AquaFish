'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Fish, Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

// Mock blog data (sẽ thay bằng API sau)
const blogPosts = [
  {
    id: '1',
    title: 'Hướng Dẫn Chăm Sóc Cá Betta Cho Người Mới',
    slug: 'huong-dan-cham-soc-ca-betta',
    excerpt: 'Cá Betta là loại cá cảnh phổ biến và dễ nuôi. Tìm hiểu cách chăm sóc cá Betta đúng cách để chúng khỏe mạnh và đẹp.',
    coverImage: 'https://images.unsplash.com/photo-1520990269108-4f2d8b1a0f5d',
    author: 'Admin AquaFish',
    publishedAt: '2024-01-15',
    readTime: '5 phút đọc',
  },
  {
    id: '2',
    title: 'Top 10 Loại Cá Cảnh Dễ Nuôi Nhất',
    slug: 'top-10-loai-ca-canh-de-nuoi',
    excerpt: 'Bạn mới bắt đầu nuôi cá cảnh? Đây là 10 loại cá dễ nuôi nhất, phù hợp cho người mới bắt đầu.',
    coverImage: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00',
    author: 'Admin AquaFish',
    publishedAt: '2024-01-10',
    readTime: '7 phút đọc',
  },
  {
    id: '3',
    title: 'Cách Setup Bể Thủy Sinh Đẹp Cho Người Mới',
    slug: 'cach-setup-be-thuy-sinh',
    excerpt: 'Hướng dẫn chi tiết cách setup bể thủy sinh từ A-Z, từ chọn bể, đèn, lọc đến cách trồng cây và nuôi cá.',
    coverImage: 'https://images.unsplash.com/photo-1497671954146-59a89ff626ff',
    author: 'Admin AquaFish',
    publishedAt: '2024-01-05',
    readTime: '10 phút đọc',
  },
  {
    id: '4',
    title: 'Xử Lý Nước Bể Cá Đúng Cách',
    slug: 'xu-ly-nuoc-be-ca',
    excerpt: 'Nước là yếu tố quan trọng nhất trong việc nuôi cá. Tìm hiểu cách xử lý nước bể cá đúng cách.',
    coverImage: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5',
    author: 'Admin AquaFish',
    publishedAt: '2024-01-01',
    readTime: '6 phút đọc',
  },
  {
    id: '5',
    title: 'Các Bệnh Thường Gặp Ở Cá Cảnh',
    slug: 'cac-benh-thuong-gap-o-ca-canh',
    excerpt: 'Nhận biết và điều trị các bệnh thường gặp ở cá cảnh để cá luôn khỏe mạnh.',
    coverImage: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f',
    author: 'Admin AquaFish',
    publishedAt: '2023-12-28',
    readTime: '8 phút đọc',
  },
  {
    id: '6',
    title: 'Chọn Thức Ăn Cho Cá Cảnh Như Thế Nào?',
    slug: 'chon-thuc-an-cho-ca-canh',
    excerpt: 'Hướng dẫn chọn thức ăn phù hợp cho từng loại cá cảnh để cá phát triển tốt nhất.',
    coverImage: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88',
    author: 'Admin AquaFish',
    publishedAt: '2023-12-25',
    readTime: '5 phút đọc',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-gray-700">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <Fish className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">AquaFish</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Trang chủ
              </Link>
              <Link href="/products" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Sản phẩm
              </Link>
              <Link href="/categories" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Danh mục
              </Link>
              <Link href="/blog" className="text-primary-600 dark:text-primary-400 font-medium">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Liên hệ
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="btn btn-outline">
                Đăng nhập
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BookOpen className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Blog AquaFish</h1>
            <p className="text-xl opacity-90">
              Kiến thức và kinh nghiệm nuôi cá cảnh, thủy sinh
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.publishedAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    {post.readTime}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium hover:gap-3 transition-all"
                  >
                    Đọc thêm
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn btn-outline px-8 py-3">
            Xem thêm bài viết
          </button>
        </div>
      </div>
    </div>
  );
}
