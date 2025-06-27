'use client'
import { ICategoryPost } from "@/types/post"
import { motion } from "framer-motion"
interface IProps {
  fetchListCategories: ICategoryPost[]
}

const CategoryBlog = (props: IProps) => {
  const { fetchListCategories } = props

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        className="flex items-center justify-center overflow-x-auto py-2 hide-scrollbar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {fetchListCategories && fetchListCategories?.length > 0 && fetchListCategories.map((category, index) => (
          <motion.div key={category.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mr-2">
            <button
              className={`px-4 py-1 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                index === 0
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-white text-red-700 border border-red-200 hover:bg-red-50"
              }`}
            >
              {category.name}
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default CategoryBlog