import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { features } from '@/utils/features.mock'
import { motion } from "framer-motion"


const Features = () => {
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

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  }


  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" {...scrollAnimation} ref={ref as React.Ref<HTMLDivElement>}>
          <div className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-2">
            Tại sao chọn chúng tôi
          </div>
          <h2 className="text-3xl font-bold mb-4">Dịch vụ của chúng tôi</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Chúng tôi cam kết mang đến những sản phẩm thịt dê tươi ngon, an toàn với dịch vụ chuyên nghiệp
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              variants={scaleIn}
              whileHover={{ y: -10 }}
            >
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features