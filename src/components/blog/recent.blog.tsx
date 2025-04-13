'use client'
import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight, Clock, Tag } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const recentPosts = [
  {
    id: 4,
    title: "Cách chọn trái cây tươi ngon khi mua sắm",
    excerpt: "Những dấu hiệu nhận biết trái cây tươi ngon và cách tránh mua phải trái cây không đảm bảo chất lượng.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    category: "Trái cây",
    date: "01/04/2025",
    readTime: "4 phút",
  },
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
    id: 6,
    title: "Công thức làm món cá hấp thảo mộc đơn giản",
    excerpt: "Hướng dẫn chi tiết cách làm món cá hấp thảo mộc thơm ngon, bổ dưỡng tại nhà.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    category: "Công thức nấu ăn",
    date: "25/03/2025",
    readTime: "10 phút",
  },
  {
    id: 7,
    title: "Mẹo bảo quản rau củ tươi lâu trong tủ lạnh",
    excerpt: "Những bí quyết đơn giản giúp rau củ luôn tươi ngon dù để trong tủ lạnh nhiều ngày. Những bí quyết đơn giản giúp rau củ luôn tươi ngon dù để trong tủ lạnh nhiều ngày",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    category: "Mẹo bảo quản",
    date: "20/03/2025",
    readTime: "5 phút",
  },
]

const popularPosts = [...recentPosts].reverse()

const RecentBlog = () => {
  const [activeTab, setActiveTab] = useState<string>("recent")

  const containerBlogMotion = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemBlogMotion = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-12">
      <div className="flex justify-between items-center mb-8">
        <div className="bg-red-50 rounded-md p-1 inline-flex">
          <button
            onClick={() => setActiveTab("recent")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
              activeTab === "recent" ? "bg-red-600 text-white" : "text-red-700 hover:bg-red-100"
            }`}
          >
            Bài Viết Mới Nhất
          </button>
          <button
            onClick={() => setActiveTab("popular")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
              activeTab === "popular" ? "bg-red-600 text-white" : "text-red-700 hover:bg-red-100"
            }`}
          >
            Phổ Biến Nhất
          </button>
        </div>
        <Link
          href="/blogs/all"
          className="text-red-600 hover:text-red-700 flex items-center text-sm font-medium"
        >
          Xem tất cả <ChevronRight size={16} />
        </Link>
      </div>

      {activeTab === "recent" && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerBlogMotion}
          initial="hidden"
          animate="show"
          key="recent"
        >
          {recentPosts.map((post) => (
            <motion.div
              key={post.id}
              variants={itemBlogMotion}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row"
            >
              <Link href={`/blogs/${post.id}`} className="flex flex-col sm:flex-row w-full">
                <div className="relative h-48 sm:h-auto sm:w-1/3">
                  <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
                <div className="p-6 sm:w-2/3">
                  <div className="flex items-center mb-2">
                    <Tag size={14} className="text-red-600 mr-2" />
                    <span className="text-xs font-medium text-red-600">{post.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-auto">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <Clock size={12} className="mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      {activeTab === "popular" && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerBlogMotion}
          initial="hidden"
          animate="show"
          key="popular"
        >
          {popularPosts.map((post) => (
            <motion.div
              key={post.id}
              variants={itemBlogMotion}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row"
            >
              <Link href={`/blog/${post.id}`} className="flex flex-col sm:flex-row w-full">
                <div className="relative h-48 sm:h-auto sm:w-1/3">
                  <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
                <div className="p-6 sm:w-2/3">
                  <div className="flex items-center mb-2">
                    <Tag size={14} className="text-red-600 mr-2" />
                    <span className="text-xs font-medium text-red-600">{post.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-auto">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <Clock size={12} className="mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  )
}

export default RecentBlog