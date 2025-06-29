"use client"
import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Star } from "lucide-react"
import { motion } from "framer-motion"

interface IProps {
  sectionRefs: SectionRefs
}

const HeroHome = (props: IProps) => {
  const { sectionRefs } = props

  return (
    <section id="home" className="relative pt-28 md:pt-32 pb-16 md:pb-20 overflow-hidden" ref={sectionRefs.home}>
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-white -z-10"></div>
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-[url('https://detuoihaihau.com/images/img1.jpg')] bg-cover bg-center opacity-10 -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-2">
              Thịt dê tươi sống chất lượng cao
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Thịt tươi ngon <br />
              <span className="text-red-600">chất lượng hàng đầu</span>
            </h1>
            <p className="text-lg text-gray-600">
              Chyên cung cấp thịt dê tươi sống chất lượng cao, đảm bảo vệ sinh an toàn thực phẩm, nguồn gốc rõ ràng.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="#products"
                  className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 w-full sm:w-auto"
                >
                  Xem sản phẩm
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border-2 border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 w-full sm:w-auto"
                >
                  Liên hệ ngay
                </Link>
              </motion.div>
            </div>

            <div className="flex items-center gap-4 pt-6">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`}
                      alt="Customer"
                      width={40}
                      height={40}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} className="text-yellow-400" fill="#facc15" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">Hơn 1000+ khách hàng hài lòng</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/hero.webp`}
                alt="Thịt tươi sống chất lượng cao"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                priority
              />

              {/* Floating badges */}
              <motion.div
                className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <p className="text-sm font-medium text-red-600">100% Tươi ngon</p>
              </motion.div>

              <motion.div
                className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <p className="text-sm font-medium text-red-600">Giao hàng nhanh</p>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-red-100 rounded-full -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-red-200 rounded-full -z-10"></div>
          </motion.div>
        </div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="w-full h-auto fill-white">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default HeroHome