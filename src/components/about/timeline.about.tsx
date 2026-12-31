'use client'
import { motion } from "framer-motion"

interface Milestone {
  year: string
  title: string
  description: string
}

const milestones: Milestone[] = [
  {
    year: "2009",
    title: "Thành lập công ty",
    description: "Bắt đầu với trang trại nhỏ tại Hải Hậu, Nam Định",
  },
  {
    year: "2012",
    title: "Mở rộng quy mô",
    description: "Liên kết với 3 trang trại địa phương, tăng năng suất",
  },
  {
    year: "2015",
    title: "Chứng nhận VSATTP",
    description: "Đạt chứng nhận vệ sinh an toàn thực phẩm quốc gia",
  },
  {
    year: "2018",
    title: "Phát triển online",
    description: "Ra mắt website và hệ thống bán hàng trực tuyến",
  },
  {
    year: "2020",
    title: "Mở rộng thị trường",
    description: "Phục vụ khách hàng trên toàn quốc với dịch vụ giao hàng",
  },
  {
    year: "2024",
    title: "Hiện tại",
    description: "Trở thành thương hiệu thịt dê tươi hàng đầu khu vực",
  },
]

const TimelineAbout = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-2">
            Quá trình
          </div>
          <h2 className="text-3xl font-bold mb-4">Hành trình phát triển</h2>
          <div className="w-20 h-1 my-2 bg-red-600 mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Từ những ngày đầu khởi nghiệp đến thành công như ngày hôm nay, đây là câu chuyện về sự kiên trì và đam mê
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200 hidden lg:block"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } flex-col lg:space-x-8`}
              >
                <div className="flex-1 lg:text-right text-center">
                  <div
                    className={`bg-white p-6 rounded-lg shadow-sm border ${index % 2 === 0 ? "lg:mr-8" : "lg:ml-8"}`}
                  >
                    <div className="text-2xl font-bold text-orange-600 mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{milestone.title}</h3>
                    <p className="text-gray-700">{milestone.description}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg z-10 hidden lg:block"></div>

                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimelineAbout