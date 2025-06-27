'use client'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { IBlogPost } from '@/types/post'
import { contactItems } from '@/utils/contact.mock'
import { customFetchAPIs } from '@/utils/custom.fetch'
import { motion } from "framer-motion"
import Link from 'next/link'
import { useState } from 'react'
import { z } from 'zod'


interface IProps {
  sectionRefs: SectionRefs
}

const Contact = (props: IProps) => {
  const { sectionRefs } = props
  const scrollAnimation = useScrollAnimation()
  const { ref } = scrollAnimation
  const [isLoading, setIsLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault()
      setIsLoading(true)
      const formData = new FormData(e.currentTarget)

      const fullname = formData.get("fullname")?.toString()
      const phone = formData.get("phone")?.toString()
      const email = formData.get("email")?.toString()
      const content = formData.get("content")?.toString()

      const isValid = schema.safeParse({ fullname, phone, email, content })
      if (!isValid.success) {
        const errors = isValid.error.flatten()
        const errorMessage = errors.fieldErrors.fullname || errors.fieldErrors.phone || errors.fieldErrors.email || errors.fieldErrors.content
        alert(errorMessage)
        return
      }
      console.log('🚀 ~ onSubmit ~ isValid:', isValid)

      await customFetchAPIs<IBlogPost[]>({
        url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/cs-api/v1/send-email`,
        method: 'POST',
        body: {
          to: 'detuoihaihau@gmail.com',
          subject: 'Email từ khách hàng',
          message: `
          Họ và tên: ${fullname},
          Số điện thoại: ${phone},
          Email: ${email},
          Nội dung: ${content}`,
        }
      })

    } catch (error) {
      console.log('🚀 ~ onSubmit ~ error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const schema = z.object({
    fullname: z.string().min(1, "Họ và tên không được để trống"),
    phone: z.string().min(1, { message: "Số điện thoại không được để trống" }),
    email: z.string().email({ message: "Email không hợp lệ" }),
    content: z.string().min(1, { message: "Nội dung không được để trống" }),
  })

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="contact" className="py-20 bg-white" ref={sectionRefs.contact}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" {...scrollAnimation} ref={ref as React.Ref<HTMLDivElement>}>
          <div className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-2">
            Liên hệ
          </div>
          <h2 className="text-3xl font-bold mb-4">Liên hệ với chúng tôi</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Hãy liên hệ với chúng tôi để được tư vấn và đặt hàng. Chúng tôi luôn sẵn sàng phục vụ quý khách.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="bg-gray-50 p-8 rounded-2xl shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold mb-6">Thông tin liên hệ</h3>
            <motion.div
              className="space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {contactItems.map((item, index) => (
                <motion.div key={index} className="flex items-start" variants={fadeInUp}>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mr-4">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-medium text-lg">{item.title}</h4>
                    <p className="text-gray-600"><Link href={item.url}>{item.content}</Link></p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-xl font-semibold mb-4">Theo dõi chúng tôi</h3>
              <div className="flex space-x-4">
                {[
                  <svg
                    key="fb"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>,
                  <svg
                    key="ig"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>,
                  <svg
                    key="tw"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753C20.18 7.773 21.692 5.25 22 4.009z" />
                  </svg>,
                ].map((icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-600 shadow-md hover:bg-red-50 transition-colors"
                    whileHover={{ scale: 1.1, backgroundColor: "#FEE2E2" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <h3 className="text-xl font-semibold mb-6">Gửi tin nhắn cho chúng tôi</h3>
            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="fullname"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Nhập họ và tên"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Nhập số điện thoại"
                  />
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Nhập địa chỉ email"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
                  Nội dung
                </label>
                <textarea
                  id="content"
                  rows={4}
                  name="content"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Nhập nội dung tin nhắn"
                ></textarea>
              </motion.div>
              <motion.button
                type="submit"
                className={`
                  w-full ${isLoading ? 'bg-red-900' : 'bg-red-600'} text-white py-3 px-6 rounded-lg
                  hover:${isLoading ? 'bg-red-900' : 'bg-red-700'}
                  focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 shadow-lg
                  ${isLoading ? 'cursor-wait' : 'cursor-pointer'}
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7 }}
                disabled={isLoading}
              >
                {isLoading ? 'Đang gửi...' : 'Gửi tin nhắn'}
              </motion.button>
            </form>
          </motion.div>

          {/* <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3746.6512917521723!2d106.26375361151449!3d20.106858618723955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31361153d4dbc031%3A0x901abc0f260b9f1!2zQ-G7rWEgaMOgbmcgdGjhu4t0IGTDqiBLaMawxqFuZyBI4bqjaSBMaW5o!5e0!3m2!1svi!2s!4v1744943750083!5m2!1svi!2s"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          /> */}
        </div>
      </div>
    </section>
  )
}

export default Contact