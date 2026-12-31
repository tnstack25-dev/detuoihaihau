'use client'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from "framer-motion"
import { estimateReadingTime, formatDateToVietnamese } from '@/utils/utils'
import { IBlogPost } from '@/types/post'

interface IProps {
  infoBlog: IBlogPost
}

const HeroBlogDetail = (props: IProps) => {
  const { infoBlog } = props

  return (
    <div className="relative h-[50vh] md:h-[60vh]">
      <Image src={infoBlog?.featured_media?.url || `${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/woocommerce-placeholder.png`} alt={infoBlog?.featured_media?.alt} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 flex items-end">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-12">
          <Link href="/tin-tuc" className="inline-flex items-center text-white mb-6 hover:underline">
            <ArrowLeft size={16} className="mr-2" />
            Quay lại Blog
          </Link>
          <motion.h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {infoBlog.title}
          </motion.h1>
          <motion.div
            className="flex flex-wrap items-center text-white/80 text-sm gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="flex items-center">
              <Tag size={14} className="mr-2" />
              {infoBlog.categories.map((category) => (
                <Link key={category.id} href={`/tin-tuc/`} className="hover:underline">
                  {category.name}
                </Link>
              ))}
            </span>
            <span className="flex items-center">
              <Calendar size={14} className="mr-2" />
              {formatDateToVietnamese(infoBlog.date)}
            </span>
            <span className="flex items-center">
              <Clock size={14} className="mr-2" />
              {estimateReadingTime(infoBlog.content)}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default HeroBlogDetail