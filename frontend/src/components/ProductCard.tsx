'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { formatCurrency, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/stores/cartStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: {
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
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.stock === 0) {
      toast.error('Sản phẩm đã hết hàng');
      return;
    }

    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      salePrice: product.salePrice,
      image: product.images[0] || '',
      stock: product.stock,
    });

    toast.success('Đã thêm vào giỏ hàng');
  };

  const currentPrice = product.salePrice || product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount
    ? calculateDiscount(product.price, product.salePrice!)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="card overflow-hidden hover:shadow-xl transition-all duration-300">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={product.images[0] || '/placeholder.png'}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-2">
              {hasDiscount && (
                <span className="badge bg-red-500 text-white px-2 py-1 text-xs font-bold">
                  -{discountPercent}%
                </span>
              )}
              {product.stock === 0 && (
                <span className="badge bg-gray-500 text-white px-2 py-1 text-xs font-bold">
                  Hết hàng
                </span>
              )}
              {product.stock > 0 && product.stock <= 5 && (
                <span className="badge bg-orange-500 text-white px-2 py-1 text-xs font-bold">
                  Sắp hết
                </span>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toast.success('Đã thêm vào yêu thích');
                }}
                className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
              >
                <Heart className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
              >
                <Eye className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full btn btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Thêm vào giỏ</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Category */}
            {product.category && (
              <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-1">
                {product.category.name}
              </p>
            )}

            {/* Name */}
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            {product.averageRating !== undefined && (
              <div className="flex items-center gap-1 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.averageRating!)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ({product.reviewCount || 0})
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                {formatCurrency(currentPrice)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            {/* Stock */}
            {product.stock > 0 && product.stock <= 10 && (
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">
                Chỉ còn {product.stock} sản phẩm
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
