'use client'
import ContactForm from '@/components/contact/contact.form'
import { contactInfo, socialLinks } from '@/utils/mock.data'
import { motion } from "framer-motion"
import { Phone,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  Sparkles,
  Award,
} from 'lucide-react'



const ContactPage = () => {

  return (
    <div className="min-h-screen bg-gray-50 pt-[72px]">
      <section className="relative py-16 overflow-hidden pt-[90px]">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-orange-500" />
              <span className="text-orange-600 font-semibold">Liên hệ</span>
              <Sparkles className="w-6 h-6 text-orange-500" />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 bg-clip-text text-transparent">
                Liên hệ với chúng tôi
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Chúng tôi luôn sẵn sàng hỗ trợ và tư vấn cho bạn về các sản phẩm thịt dê tươi chất lượng cao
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 ${info.bg} rounded-lg flex items-center justify-center mb-4`}>
                <info.icon className={`w-6 h-6 ${info.color}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
              {info.action ? (
                <a href={info.action} className="text-red-600 font-medium hover:text-red-700 block mb-1">
                  {info.content}
                </a>
              ) : (
                <p className="text-red-600 font-medium mb-1">{info.content}</p>
              )}
              <p className="text-sm text-gray-600">{info.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ContactForm />

          {/* Map and Additional Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            {/* Map */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="p-6 border-b">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Navigation className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Vị trí cửa hàng</h3>
                </div>
              </div>
              <div id="map" className="h-[310px] bg-gray-100 relative">
                {/* Placeholder for map - In real implementation, you would use Google Maps or similar */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 font-medium">Xóm 2, Hải Xuân - Hải Hậu -Nam Định</p>
                    <p className="text-sm text-gray-500 mt-1">Cửa hàng thịt dê tươi Khương Hải Linh</p>
                    <a
                      href="https://maps.app.goo.gl/MM7qcqSEJwSjvC2b7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center mt-3 text-red-500 hover:text-red-700 font-medium"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Xem trên Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-white text-gray-900 shadow-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Cần hỗ trợ ngay?</h3>
              <p className="mb-6">Liên hệ trực tiếp với chúng tôi để được tư vấn nhanh chóng</p>
              <div className="space-y-3">
                <a
                  href="tel:0388700628"
                  className="flex items-center space-x-3 bg-gray-50 text-red-600 p-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Gọi ngay: 0388700628</span>
                </a>
                <a
                  href="https://zalo.me/0388700628"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 bg-blue-500 text-white p-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat qua Zalo</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Kết nối với chúng tôi</h3>
            <p className="text-gray-600 mb-6">
              Theo dõi chúng tôi trên các mạng xã hội để cập nhật thông tin mới nhất
            </p>
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center space-x-3 p-4 ${social.bg} rounded-lg hover:shadow-md transition-all`}
                >
                  <social.icon className={`w-6 h-6 ${social.color}`} />
                  <span className="font-medium text-gray-900">{social.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Câu hỏi thường gặp</h2>
            <p className="text-gray-600">Một số câu hỏi khách hàng thường quan tâm</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                question: "Thịt dê có tươi không?",
                answer:
                  "Chúng tôi cam kết 100% thịt dê tươi sống, được giết mổ trong ngày và bảo quản ở nhiệt độ phù hợp.",
              },
              {
                question: "Có giao hàng tận nơi không?",
                answer: "Có, chúng tôi giao hàng tận nơi trong vòng 2-4 giờ tại khu vực Hải Hậu và các vùng lân cận.",
              },
              {
                question: "Làm sao để đặt hàng số lượng lớn?",
                answer: "Vui lòng liên hệ trực tiếp qua hotline 0388 700 628 để được tư vấn và báo giá ưu đãi.",
              },
              {
                question: "Có chính sách đổi trả không?",
                answer: "Chúng tôi hỗ trợ đổi trả trong vòng 24 giờ nếu sản phẩm không đúng chất lượng cam kết.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default ContactPage