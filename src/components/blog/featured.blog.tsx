'use client'
import { ChevronRight, Clock } from 'lucide-react'
import Link from 'next/link'
import { motion } from "framer-motion"
import Image from 'next/image'


const featuredPosts = [
  {
    id: 1,
    title: "10 loại rau củ tốt nhất cho sức khỏe mùa hè",
    excerpt: "Khám phá những loại rau củ giàu dinh dưỡng giúp cơ thể khỏe mạnh trong những ngày nắng nóng.",
    image: "http://localhost:3000/images/img1.jpg",
    category: "Rau củ",
    date: "15/04/2025",
    readTime: "5 phút",
  },
  {
    id: 2,
    title: "Bí quyết bảo quản hải sản tươi ngon trong nhiều ngày",
    excerpt: "Những phương pháp đơn giản giúp giữ hải sản luôn tươi ngon mà không cần đông lạnh.",
    image: "http://localhost:3000/images/img1.jpg",
    category: "Hải sản",
    date: "10/04/2025",
    readTime: "7 phút",
  },
  {
    id: 3,
    title: "5 công thức chế biến thịt bò tươi ngon cho bữa tối",
    excerpt: "Những món ăn đơn giản, nhanh chóng từ thịt bò tươi ngon cho bữa tối gia đình. Những bí quyết đơn giản giúp rau củ luôn tươi ngon dù để trong tủ lạnh nhiều ngày",
    image: "http://localhost:3000/images/img1.jpg",
    category: "Thịt tươi",
    date: "05/04/2025",
    readTime: "8 phút",
  },
]

const FeaturedBlog = () => {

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
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Bài Viết Nổi Bật</h2>
        <Link
          href="/blogs/featured"
          className="text-red-600 hover:text-red-700 flex items-center text-sm font-medium"
        >
          Xem tất cả <ChevronRight size={16} />
        </Link>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerBlogMotion}
        initial="hidden"
        animate="show"
      >
        {featuredPosts.map((post) => (
          <motion.div
            key={post.id}
            variants={itemBlogMotion}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <Link href={`/blogs/${post.id}`}>
              <div className="relative h-48 w-full">
                <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <Clock size={14} className="mr-1" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default FeaturedBlog