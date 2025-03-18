import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from "framer-motion"

interface IProps {
  sectionRefs: SectionRefs
}

const About = (props: IProps) => {
  const { sectionRefs } = props
  const scrollAnimation = useScrollAnimation()
  const { ref } = scrollAnimation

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

  return (
    <section id="about" className="py-20 bg-gray-50 relative overflow-hidden" ref={sectionRefs.about}>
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
            Về chúng tôi
          </div>
          <h2 className="text-3xl font-bold mb-4">Giới thiệu về cửa hàng</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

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
              className="absolute -bottom-6 -right-6 md:right-auto md:left-[60%] bg-red-600 text-white p-4 rounded-2xl shadow-lg"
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
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Xem sản phẩm
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
          </motion.div>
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

export default About