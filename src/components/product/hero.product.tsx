'use client'
import { motion } from "framer-motion"
import { Award, Clock, MapPin, Sparkles } from "lucide-react"
import { memo } from "react"

const HeroProduct = () => {
  return (
    <section className="relative py-16 overflow-hidden pt-[90px]">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-orange-500" />
            <span className="text-orange-600 font-semibold">Sản phẩm chất lượng cao</span>
            <Sparkles className="w-6 h-6 text-orange-500" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 bg-clip-text text-transparent">
              Thịt Dê Tươi Ngon
            </span>
            <br />
            <span className="text-gray-800">Chất Lượng Hàng Đầu</span>
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Chuyên cung cấp thịt dê tươi sống chất lượng cao, đảm bảo vệ sinh an toàn thực phẩm, nguồn gốc rõ ràng từ
            những trang trại uy tín
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="font-medium">Chứng nhận chất lượng</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <Clock className="w-5 h-5 text-blue-500" />
              <span className="font-medium">Tươi mỗi ngày</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <MapPin className="w-5 h-5 text-green-500" />
              <span className="font-medium">Nguồn gốc Hải Hậu</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default memo(HeroProduct)