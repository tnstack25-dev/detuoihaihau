import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ProductItem } from "@/interfaces/interfaces"
import { ChevronRight, Heart, ShoppingCart } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"


const products: ProductItem[] = [
  {
    name: "Thịt bò tươi",
    description: "Thịt bò tươi ngon, mềm, nhiều dinh dưỡng, phù hợp cho nhiều món ăn.",
    image: "http://localhost:3000/images/img1.jpg",
    price: "Liên hệ báo giá",
    badge: "Bán chạy",
  },
  {
    name: "Thịt heo tươi",
    description: "Thịt heo tươi ngon, đảm bảo vệ sinh, phù hợp cho nhiều món ăn hàng ngày.",
    image: "http://localhost:3000/images/img1.jpg",
    price: "Liên hệ báo giá",
    badge: "Mới",
  },
  {
    name: "Thịt gà tươi",
    description: "Thịt gà tươi ngon, thơm ngọt, giàu protein, dễ chế biến thành nhiều món.",
    image: "http://localhost:3000/images/img1.jpg",
    price: "Liên hệ báo giá",
  },
  {
    name: "Thịt cừu",
    description: "Thịt cừu tươi ngon, thơm ngọt, giàu dinh dưỡng, phù hợp cho các món nướng.",
    image: "http://localhost:3000/images/img1.jpg",
    price: "Liên hệ báo giá",
  },
  {
    name: "Thịt dê",
    description: "Thịt dê tươi ngon, thơm ngọt, giàu dinh dưỡng, phù hợp cho các món lẩu.",
    image: "http://localhost:3000/images/img1.jpg",
    price: "Liên hệ báo giá",
    badge: "Đặc biệt",
  },
  {
    name: "Thịt bò Wagyu",
    description: "Thịt bò Wagyu cao cấp, vân mỡ đẹp, thơm ngon, mềm, phù hợp cho các món nướng.",
    image: "http://localhost:3000/images/img1.jpg",
    price: "Liên hệ báo giá",
    badge: "Cao cấp",
  },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Products = (props: any) => {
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
          {["Tất cả", "Thịt bò", "Thịt heo", "Thịt gà", "Thịt cừu"].map((category, index) => (
            <motion.button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${index === 0 ? "bg-red-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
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
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={product.image || "http://localhost:3000/images/img1.jpg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {product.badge && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </div>
                )}

                <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.button
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-600 mx-2"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ShoppingCart size={18} />
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-600 mx-2"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart size={18} />
                  </motion.button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-red-600 font-semibold">{product.price}</span>
                  <motion.button
                    className="p-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ShoppingCart size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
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

export default Products