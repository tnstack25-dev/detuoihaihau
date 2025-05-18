'use client'
import { motion } from "framer-motion"

const HeroBlog = () => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('https://detuoihaihau.com/images/img1.jpg')] bg-cover bg-center opacity-10" />
      <div className="relative max-w-7xl mx-auto text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-red-600 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Khám phá những bài viết hữu ích về thịt dê tươi, công thức nấu ăn và mẹo bảo quản
        </motion.h1>
        {/* <motion.p
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Khám phá những bài viết hữu ích về thịt dê tươi, công thức nấu ăn và mẹo bảo quản
        </motion.p> */}
      </div>
    </section>
  )
}

export default HeroBlog