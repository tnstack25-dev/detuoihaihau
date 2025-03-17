import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { TestimonialItem } from "@/interfaces/interfaces"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import Image from "next/image"

const testimonials: TestimonialItem[] = [
  {
    comment:
      "Thịt tươi ngon, chất lượng cao. Tôi rất hài lòng với dịch vụ của cửa hàng. Nhân viên nhiệt tình, giao hàng nhanh chóng.",
    name: "Nguyễn Văn A",
    role: "Khách hàng thường xuyên",
    avatar: "http://localhost:3000/images/img1.jpg",
  },
  {
    comment:
      "Đã mua thịt ở đây nhiều lần và luôn hài lòng với chất lượng. Thịt tươi ngon, giá cả hợp lý, dịch vụ tốt.",
    name: "Trần Thị B",
    role: "Chủ nhà hàng",
    avatar: "http://localhost:3000/images/img1.jpg",
  },
  {
    comment:
      "Cửa hàng có nhiều loại thịt đa dạng, chất lượng tốt. Nhân viên tư vấn nhiệt tình, giúp tôi chọn được loại thịt phù hợp.",
    name: "Lê Văn C",
    role: "Đầu bếp",
    avatar: "http://localhost:3000/images/img1.jpg",
  },
]

interface IProps {
  sectionRefs: SectionRefs
}

const Feedbacks = (props: IProps) => {
  const { sectionRefs } = props
  const scrollAnimation = useScrollAnimation()
  const { ref } = scrollAnimation

  return (
    <section id="testimonials" className="py-20 bg-gray-50 relative overflow-hidden" ref={sectionRefs.testimonials}>
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          className="w-full h-auto fill-white transform rotate-180"
        >
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 pt-10">
        <motion.div className="text-center mb-12" {...scrollAnimation} ref={ref as React.Ref<HTMLDivElement>}>
          <div className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-2">
            Đánh giá
          </div>
          <h2 className="text-3xl font-bold mb-4">Khách hàng nói gì về chúng tôi</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonials */}
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg relative"
              whileHover={{ y: -5 }}
              {...scrollAnimation}
              ref={ref as React.Ref<HTMLDivElement>}
            >
              {/* Quote mark */}
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <div className="flex items-center mb-4 pt-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#FACC15" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-6 italic">&quot;{testimonial.comment}&quot;&quot;</p>
              <div className="flex items-center">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                  <Image
                    src={testimonial.avatar || "http://localhost:3000/images/img1.jpg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="w-full h-auto fill-white">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default Feedbacks