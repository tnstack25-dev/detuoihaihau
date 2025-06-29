'use client'
import { useState } from "react"
import {
  Heart,
  Shield,
  Target,
  Eye,
  Zap,
  Leaf,
  ChevronRight,
} from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import Link from "next/link"


interface TeamMember {
  name: string
  position: string
  image: string
  description: string
}


interface Value {
  icon: React.ElementType
  title: string
  description: string
  color: string
  bg: string
}

const teamMembers: TeamMember[] = [
  {
    name: "Nguyễn Văn Minh",
    position: "Giám đốc điều hành",
    image: "/placeholder.svg?height=300&width=300",
    description: "15 năm kinh nghiệm trong ngành chăn nuôi và kinh doanh thịt dê",
  },
  {
    name: "Trần Thị Lan",
    position: "Trưởng phòng Chất lượng",
    image: "/placeholder.svg?height=300&width=300",
    description: "Chuyên gia về an toàn thực phẩm và kiểm soát chất lượng",
  },
  {
    name: "Lê Văn Hùng",
    position: "Trưởng phòng Sản xuất",
    image: "/placeholder.svg?height=300&width=300",
    description: "Quản lý quy trình sản xuất và đảm bảo tiêu chuẩn vệ sinh",
  },
  {
    name: "Phạm Thị Mai",
    position: "Trưởng phòng Kinh doanh",
    image: "/placeholder.svg?height=300&width=300",
    description: "Phát triển thị trường và chăm sóc khách hàng chuyên nghiệp",
  },
]



const values: Value[] = [
  {
    icon: Shield,
    title: "Chất lượng đảm bảo",
    description: "Cam kết 100% thịt dê tươi sống, nguồn gốc rõ ràng, đạt tiêu chuẩn vệ sinh an toàn thực phẩm",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: Heart,
    title: "Tận tâm phục vụ",
    description: "Đặt khách hàng làm trung tâm, luôn lắng nghe và đáp ứng nhu cầu một cách tốt nhất",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: Leaf,
    title: "Bền vững môi trường",
    description: "Chăn nuôi theo hướng sinh thái, thân thiện với môi trường và phát triển bền vững",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Đổi mới sáng tạo",
    description: "Không ngừng cải tiến quy trình, ứng dụng công nghệ để nâng cao chất lượng sản phẩm",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
]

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

const TabsAbout = () => {
  const [activeTab, setActiveTab] = useState("story")

  return (
    <section className="py-30 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          className="w-full h-auto fill-white transform rotate-180"
        >
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center items-center mb-12"
        >
          <div className="bg-white rounded-lg p-2 shadow-sm flex justify-center items-center">
            {[
              { id: "story", label: "Câu chuyện", icon: "📖" },
              { id: "mission", label: "Sứ mệnh", icon: "🎯" },
              { id: "values", label: "Giá trị", icon: "💎" },
              // { id: "team", label: "Đội ngũ", icon: "👥" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? "bg-orange-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "story" && (
            <section className="py-5 relative overflow-hidden">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="relative h-80 md:h-[400px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/hero.webp`}
                      alt="Cửa hàng thịt tươi sống"
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Experience badge */}
                  <motion.div
                    className="absolute -bottom-6 -right-6 md:right-auto z-10 md:left-[60%] bg-red-600 text-white p-4 rounded-2xl shadow-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <p className="text-3xl font-bold">10+</p>
                    <p className="text-sm">Năm kinh nghiệm</p>
                  </motion.div>

                  {/* Decorative elements */}
                  <div className="absolute -top-6 -left-6 w-20 h-20 bg-red-100 rounded-full -z-10"></div>
                </motion.div>

                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h3 className="text-2xl font-semibold">Cửa hàng thịt dê tươi sống chất lượng cao</h3>
                  <p className="text-gray-600">
                    Với hơn 10 năm kinh nghiệm trong ngành, chúng tôi tự hào là địa chỉ tin cậy cung cấp thịt dê
                    tươi sống chất lượng cao cho người tiêu dùng.
                  </p>
                  <p className="text-gray-600">
                    Chúng tôi cam kết mang đến những sản phẩm thịt tươi ngon, an toàn, có nguồn gốc rõ ràng, đáp ứng nhu
                    cầu của khách hàng và góp phần bảo vệ sức khỏe cộng đồng.
                  </p>

                  <motion.div
                    className="grid grid-cols-2 gap-4 pt-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {[
                      "Thịt tươi ngon, chất lượng cao",
                      "Đảm bảo vệ sinh an toàn thực phẩm",
                      "Nguồn gốc xuất xứ rõ ràng",
                      "Giá cả hợp lý, cạnh tranh",
                    ].map((item, index) => (
                      <motion.div key={index} className="flex items-center gap-3" variants={fadeInUp}>
                        <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-red-600"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span className="text-sm md:text-base">{item}</span>
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="pt-4">
                    <Link
                      href="/san-pham"
                      className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                      Xem sản phẩm
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </section>
          )}

          {activeTab === "mission" && (
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Sứ mệnh & Tầm nhìn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Sứ mệnh</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Cung cấp sản phẩm thịt dê tươi sống chất lượng cao, an toàn và bổ dưỡng cho mọi gia đình Việt Nam.
                    Chúng tôi cam kết mang đến trải nghiệm mua sắm tuyệt vời với dịch vụ chuyên nghiệp và tận tâm.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Eye className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Tầm nhìn</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Trở thành thương hiệu thịt dê tươi hàng đầu Việt Nam, được khách hàng tin tưởng và lựa chọn. Phát
                    triển bền vững, góp phần nâng cao chất lượng cuộc sống và sức khỏe cộng đồng.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "values" && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Giá trị cốt lõi</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className={`w-16 h-16 ${value.bg} rounded-full flex items-center justify-center mb-6`}>
                      <value.icon className={`w-8 h-8 ${value.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "team" && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Đội ngũ lãnh đạo</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="relative">
                      <Image
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        width={300}
                        height={300}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                      <p className="text-orange-600 font-medium mb-3">{member.position}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="w-full h-auto fill-white">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
    </section>

  )
}

export default TabsAbout