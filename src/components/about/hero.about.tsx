'use client'
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const HeroAbout = () => {
  return (
    <section className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-6">Về Dê Tươi Hải Hậu</h1>
          <p className="text-xl mb-8 leading-relaxed">
            Hơn 10 năm kinh nghiệm trong việc cung cấp thịt dê tươi sống chất lượng cao, phục vụ hàng nghìn gia đình
            Việt Nam với sự tận tâm và chuyên nghiệp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Play className="w-5 h-5 mr-2" />
              Xem video giới thiệu
            </motion.button> */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors flex items-center justify-center cursor-pointer"
            >
              Tìm hiểu thêm
              <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroAbout