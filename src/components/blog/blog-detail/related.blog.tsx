'use client'
import { Calendar } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from "framer-motion"

const relatedPosts = [
  {
    id: 5,
    title: "Lợi ích sức khỏe của việc ăn rau xanh mỗi ngày",
    excerpt: "Khám phá những lợi ích tuyệt vời mà rau xanh mang lại cho sức khỏe của bạn.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    category: "Rau củ",
    date: "28/03/2025",
    readTime: "6 phút",
  },
  {
    id: 8,
    title: "Cách chế biến rau củ giữ nguyên dinh dưỡng",
    excerpt: "Những phương pháp nấu ăn giúp bảo toàn vitamin và khoáng chất trong rau củ.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    category: "Công thức nấu ăn",
    date: "12/03/2025",
    readTime: "8 phút",
  },
  {
    id: 9,
    title: "Top 5 loại rau củ giúp tăng cường miễn dịch",
    excerpt: "Những loại rau củ siêu dinh dưỡng giúp hệ miễn dịch của bạn luôn khỏe mạnh.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    category: "Rau củ",
    date: "05/03/2025",
    readTime: "4 phút",
  },
]

const RelatedBlog = () => {
  return (
    <div className="lg:col-span-1">
      <div className="sticky top-8">
        <h3 className="text-xl font-semibold mb-6">Bài viết liên quan</h3>
        <div className="space-y-6">
          {relatedPosts.map((post) => (
            <motion.div key={post.id} whileHover={{ y: -5 }} className="group">
              <Link href={`/blog/${post.id}`} className="flex gap-4">
                <div className="relative h-20 w-20 flex-shrink-0 rounded-md overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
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
                    <span>{post.date}</span>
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