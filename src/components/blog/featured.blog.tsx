'use client'
import { Clock } from 'lucide-react'
import Link from 'next/link'
import { motion } from "framer-motion"
import Image from 'next/image'
import { estimateReadingTime, formatDateToVietnamese } from '@/utils/utils'
import { IBlogPost } from '@/types/post'

interface IProps {
  fetchListBlogs: IBlogPost[]
}


const FeaturedBlog = (props: IProps) => {
  const { fetchListBlogs } = props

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
      {/* <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Bài Viết Nổi Bật</h2>
        <Link
          href="/blogs/featured"
          className="text-red-600 hover:text-red-700 flex items-center text-sm font-medium"
        >
          Xem tất cả <ChevronRight size={16} />
        </Link>
      </div> */}

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-8"
        variants={containerBlogMotion}
        initial="hidden"
        animate="show"
      >
        {fetchListBlogs && fetchListBlogs?.length > 0 && fetchListBlogs.map((post) => (
          <motion.div
            key={post.id}
            variants={itemBlogMotion}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <Link href={`/${post.slug}-${post.id}.html`} className="block">
              <div className="relative h-48 w-full">
                <Image
                  src={post?.featured_media?.url || `${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/woocommerce-placeholder.png`}
                  alt={post.title}
                  fill
                  sizes='auto'
                  loading='lazy'
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                  {post?.categories[0].name || "Chưa có danh mục"}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                {/* <p className="text-gray-600 mb-4 line-clamp-3" >{post.excerpt.rendered}</p> */}
                <div className="text-gray-600 mb-4 line-clamp-2" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
                <div className="flex items-center text-sm text-gray-500">
                  <span>{formatDateToVietnamese(post.date)}</span>
                  <span className="mx-2">•</span>
                  <Clock size={14} className="mr-1" />
                  <span>{estimateReadingTime(post.content)}</span>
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