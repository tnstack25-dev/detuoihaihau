'use client'
// import Image from 'next/image'
import { motion } from "framer-motion"
import SocialShare from './social.share'
import { IBlogPost } from "@/types/post"

interface IProps {
  infoBlog: IBlogPost
}

const ContentBlogDetail = (props: IProps) => {
  const { infoBlog } = props

  return (
    <div className="lg:col-span-3">
      {/* <div className="flex items-center mb-8">
        <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
          <Image
            src={infoBlog.author?.avatar || "/placeholder.svg"}
            alt={infoBlog.author?.name || "Author"}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="font-medium">{infoBlog.author?.name}</h3>
          <p className="text-sm text-gray-500">{infoBlog.author?.name}</p>
        </div>
      </div> */}

      <motion.div
        // className="prose prose-red max-w-none"
        className="content-style"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        dangerouslySetInnerHTML={{ __html: infoBlog.content }}
      />

      {/* Tags */}
      <div className="mt-8 flex flex-wrap gap-2">
        {infoBlog?.tags.map((tag) => (
          <button
            key={tag.id}
            className="px-4 py-1 text-sm rounded-full border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
          >
            {tag.name}
          </button>
        ))}
      </div>

      <div className="my-12 border-t border-gray-200" />

      {/* Social Share */}
      <SocialShare />

      <div className="my-12 border-t border-gray-200" />

      {/* Comments Section */}
      {/* <div className="mt-12">
        <h3 className="text-xl font-semibold mb-6">Bình luận (24)</h3>
        Comment form would go here
      </div> */}
    </div>
  )
}

export default ContentBlogDetail