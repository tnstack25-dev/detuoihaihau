'use client'
import { Calendar } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from "framer-motion"
import { formatDateToVietnamese } from '@/utils/utils'
import { IBlogPost } from '@/types/post'


interface IProps {
  listPosts: IBlogPost[]
}

const RelatedBlog = (props: IProps) => {
  const { listPosts } = props

  return (
    <div className="lg:col-span-1">
      <div className="sticky top-8">
        <h3 className="text-xl font-semibold mb-6">Bài viết liên quan</h3>
        <div className="space-y-6">
          {listPosts && listPosts?.slice(0, 5)?.map((post) => (
            <motion.div key={post.id} whileHover={{ y: -5 }} className="group">
              <Link href={`/${post.slug}-${post.id}.html`} className="flex gap-4">
                <div className="relative h-20 w-20 flex-shrink-0 rounded-md overflow-hidden">
                  <Image
                    src={post?.featured_media?.url || `${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/woocommerce-placeholder.png`}
                    alt={post?.featured_media?.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h4 className="font-medium line-clamp-2 group-hover:text-red-600 transition-colors">
                    {post.title}
                  </h4>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Calendar size={12} className="mr-1" />
                    <span>{formatDateToVietnamese(post.date)}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-red-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4">Đăng ký nhận bài viết mới</h3>
          <p className="text-sm text-gray-600 mb-4">Nhận thông báo khi có bài viết mới về thực phẩm tươi sống</p>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Email của bạn"
              className="w-full px-3 py-2 border border-red-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
            <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
              Đăng ký
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RelatedBlog