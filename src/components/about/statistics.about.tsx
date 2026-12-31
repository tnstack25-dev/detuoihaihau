'use client'
import { motion } from "framer-motion"
import {
  Award,
  Users,
  Factory,
  TrendingUp
} from "lucide-react"

interface Statistic {
  icon: React.ElementType
  number: string
  label: string
  description: string
  color: string
  bg: string
}

const statistics: Statistic[] = [
  {
    icon: Users,
    number: "5,000+",
    label: "Khách hàng tin tưởng",
    description: "Phục vụ hàng nghìn gia đình",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: Award,
    number: "10+",
    label: "Năm kinh nghiệm",
    description: "Chuyên nghiệp và uy tín",
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    icon: Factory,
    number: "5",
    label: "Trang trại liên kết",
    description: "Nguồn cung ổn định",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: TrendingUp,
    number: "99%",
    label: "Khách hàng hài lòng",
    description: "Chất lượng được công nhận",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
]

const StatisticsAbout = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 ${stat.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
              <p className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</p>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default StatisticsAbout