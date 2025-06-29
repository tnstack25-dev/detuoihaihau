import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import CardProduct from '../product/card.product'
import { useHomeContext } from '@/context/home.context'

interface IProps {
  sectionRefs: SectionRefs
}

const ProductsHome = (props: IProps) => {
  const { sectionRefs } = props
  const { categories, products } = useHomeContext()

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

  return (
    <section id="products" className="py-20 bg-white" ref={sectionRefs.products}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" {...scrollAnimation} ref={ref as React.Ref<HTMLDivElement>}>
          <div className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-2">
            Sản phẩm
          </div>
          <h2 className="text-3xl font-bold mb-4">Sản phẩm của chúng tôi</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Chúng tôi cung cấp đa dạng các loại thịt tươi sống chất lượng cao, đáp ứng mọi nhu cầu của khách hàng.
          </p>
        </motion.div>

        {/* Product filter tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {categories && categories.map((category, index) => (
            <motion.button
              key={category.id}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all
                ${index === 0 ? "bg-red-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
                cursor-pointer
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Product Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {products && products.map((product, index) => (
            <CardProduct key={index} product={product} />
          ))}
        </motion.div>


        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-4 text-base font-medium text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Liên hệ đặt hàng
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProductsHome