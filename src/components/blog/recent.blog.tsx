'use client'
import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight, Clock, Tag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { estimateReadingTime, formatDateToVietnamese } from "@/utils/utils"
import { IBlogPost } from "@/types/post"



interface IProps {
  fetchListBlogs: IBlogPost[]
}

const RecentBlog = (props: IProps) => {
  const { fetchListBlogs } = props
  const popularPosts = [...fetchListBlogs].reverse()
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
          {fetchListBlogs && fetchListBlogs?.map((post) => (
            <motion.div
              key={post.id}
              variants={itemBlogMotion}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row"
            >
              <Link href={`/${post.slug}-${post.id}.html`} className="flex flex-col sm:flex-row w-full">
                <div className="relative h-48 sm:h-auto sm:w-1/3">
                  <Image
                    src={post?.featured_media?.url || `${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/woocommerce-placeholder.png`}
                    alt={post?.title}
                    fill
                    sizes="auto"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:w-2/3">
                  <div className="flex items-center mb-2">
                    <Tag size={14} className="text-red-600 mr-2" />
                    <span className="text-xs font-medium text-red-600">{post.categories[0].name}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                  {/* <p className="text-gray-600 mb-4 text-sm line-clamp-2">{post.excerpt.rendered}</p> */}
                  <div className="text-gray-600 mb-4 line-clamp-2" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
                  <div className="flex items-center text-sm text-gray-500 mt-auto">
                    <span>{formatDateToVietnamese(post.date)}</span>
                    <span className="mx-2">•</span>
                    <Clock size={12} className="mr-1" />
                    <span>{estimateReadingTime(post.content)}</span>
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
              <Link href={`/${post.slug}-${post.id}.html`} className="flex flex-col sm:flex-row w-full">
                <div className="relative h-48 sm:h-auto sm:w-1/3">
                  <Image
                    src={post?.featured_media?.url || `${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/woocommerce-placeholder.png`}
                    alt={post?.title}
                    fill
                    sizes="auto"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:w-2/3">
                  <div className="flex items-center mb-2">
                    <Tag size={14} className="text-red-600 mr-2" />
                    <span className="text-xs font-medium text-red-600">{post.categories[0].name}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                  {/* <p className="text-gray-600 mb-4 text-sm line-clamp-2">{post.excerpt}</p> */}
                  <div className="text-gray-600 mb-4 line-clamp-2" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
                  <div className="flex items-center text-xs text-gray-500 mt-auto">
                    <span>{formatDateToVietnamese(post.date)}</span>
                    <span className="mx-2">•</span>
                    <Clock size={12} className="mr-1" />
                    <span>{estimateReadingTime(post.content)}</span>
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