'use client'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from "framer-motion"
import { post } from '@/app/blogs/[slug]/page'


const HeroBlogDetail = () => {
  return (
    <div className="relative h-[50vh] md:h-[60vh]">
      <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 flex items-end">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-12">
          <Link href="/blogs" className="inline-flex items-center text-white mb-6 hover:underline">
            <ArrowLeft size={16} className="mr-2" />
            Quay lại Blog
          </Link>
          <motion.h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {post.title}
          </motion.h1>
          <motion.div
            className="flex flex-wrap items-center text-white/80 text-sm gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="flex items-center">
              <Tag size={14} className="mr-2" />
              {post.category}
            </span>
            <span className="flex items-center">
              <Calendar size={14} className="mr-2" />
              {post.date}
            </span>
            <span className="flex items-center">
              <Clock size={14} className="mr-2" />
              {post.readTime} đọc
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default HeroBlogDetail