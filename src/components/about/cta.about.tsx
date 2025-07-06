'use client'
import { motion } from "framer-motion"
import { Phone, ArrowRight } from "lucide-react"
import Link from "next/link"

const CtaAbout = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold mb-4">Sẵn sàng trải nghiệm sản phẩm của chúng tôi?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Hãy để chúng tôi mang đến cho bạn những sản phẩm thịt dê tươi ngon nhất với dịch vụ chuyên nghiệp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/san-pham"
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              Xem sản phẩm
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              href="tel:0388700628"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Liên hệ ngay
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CtaAbout