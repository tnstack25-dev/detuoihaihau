'use client'
import { AlertCircle, Calendar, CheckCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from "framer-motion"
import { formatDateToVietnamese } from '@/utils/utils'
import { IBlogPost } from '@/types/post'
import { useState } from 'react'
import { customFetchAPIs } from '@/utils/custom.fetch'


interface IProps {
  listPosts: IBlogPost[]
}

const RelatedBlog = (props: IProps) => {
  const { listPosts } = props

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    try {
      const res = await customFetchAPIs<{ message: string, status: number }>({
        url: '/api/send-email',
        method: 'POST',
        body: {
          to: 'detuoihaihau@gmail.com',
          subject: 'Khách hàng liên hệ',
          text: `Email: ${email}\nNội dung: Đăng ký nhận thông tin mới`,
          html: `<p><strong>Email:</strong> ${email}</p><p><strong>Nội dung:</strong> Đăng ký nhận thông tin mới</p>`,
        }
      })

      if (res.status !== 200) throw new Error("Server error");
      setStatus("success");
      setEmail("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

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
      <p className="text-sm text-gray-600 mb-4">
        Nhận thông báo khi có bài viết mới về thực phẩm tươi sống
      </p>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="email"
          placeholder="Email của bạn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === "loading" || status === "success"}
          className="w-full px-3 py-2 border border-red-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {status === "loading"
            ? "Đang gửi..."
            : status === "success"
            ? "Đã đăng ký"
            : "Đăng ký"}
        </button>
      </form>

      <div className="mt-4 min-h-[24px]">
        <AnimatePresence>
          {status === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="flex items-center text-green-600"
            >
              <CheckCircle className="mr-2" size={20} />
              Cảm ơn bạn đã đăng ký!
            </motion.div>
          )}
          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
              className="flex items-center text-red-600"
            >
              <AlertCircle className="mr-2" size={20} />
              Gửi thất bại, vui lòng thử lại.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
      </div>
    </div>
  )
}

export default RelatedBlog