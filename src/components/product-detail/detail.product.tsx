'use client'

import { useProductContext } from "@/context/product.context"
import { IReviews } from "@/types/product"
import { formatDateToVietnamese } from "@/utils/utils"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Star } from "lucide-react"
import { useState } from "react"

interface IProps {
  reviews: IReviews[]
}

const specifications = {
  "Xuất xứ": "Hải Hậu, Nam Định",
  "Khối lượng": "1kg ± 50g",
  "Bảo quản": "Ngăn mát tủ lạnh 0-4°C",
  "Hạn sử dụng": "3 ngày kể từ ngày sản xuất",
  "Đóng gói": "Túi PA/PE an toàn thực phẩm",
  "Chứng nhận": "VSATTP, HACCP",
}

const DetailProduct = (props: IProps) => {
  const { reviews } = props
  const { product } = useProductContext()
  const [activeTab, setActiveTab] = useState("description")

  return (
    <div className="bg-white rounded-lg shadow-sm mb-16">
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            { id: "description", label: "Mô tả sản phẩm" },
            { id: "specifications", label: "Thông tin sản phẩm" },
            { id: "reviews", label: `Đánh giá (${reviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-orange-500 text-orange-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === "description" && (
            <motion.div
              key="description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="prose max-w-none"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Mô tả chi tiết</h3>
              <div className="text-gray-700 leading-relaxed">
                <div className="content-style" dangerouslySetInnerHTML={{ __html: product?.description ?? '' }} />
              </div>
            </motion.div>
          )}

          {activeTab === "specifications" && (
            <motion.div
              key="specifications"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin sản phẩm</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">{key}:</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "reviews" && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Đánh giá từ khách hàng</h3>
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {review.reviewer.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{review.reviewer}</p>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            {review.verified && (
                              <span className="flex items-center text-xs text-green-600">
                                <Check className="w-3 h-3 mr-1" />
                                Đã mua hàng
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{formatDateToVietnamese(review.date_created)}</span>
                    </div>
                    <p className="text-gray-700 ml-13">
                      <div dangerouslySetInnerHTML={{ __html: review.review }} />
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default DetailProduct