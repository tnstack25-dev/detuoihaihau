'use client'
import Image from 'next/image'
import { motion } from "framer-motion"
import { post } from '@/app/blogs/[slug]/page'
import SocialShare from './social.share'

const ContentBlogDetail = () => {
  return (
    <div className="lg:col-span-2">
      <div className="flex items-center mb-8">
        <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
          <Image
            src={post.author.avatar || "/placeholder.svg"}
            alt={post.author.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="font-medium">{post.author.name}</h3>
          <p className="text-sm text-gray-500">{post.author.role}</p>
        </div>
      </div>

      <motion.div
        className="prose prose-red max-w-none"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags */}
      <div className="mt-8 flex flex-wrap gap-2">
        {post.tags.map((tag, index) => (
          <button
            key={index}
            className="px-4 py-1 text-sm rounded-full border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Social Share */}
      <SocialShare />

      <div className="my-12 border-t border-gray-200" />

      {/* Comments Section */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-6">Bình luận (24)</h3>
        {/* Comment form would go here */}
      </div>
    </div>
  )
}

export default ContentBlogDetail