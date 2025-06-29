'use client'
import { IProduct } from "@/types/product"
import { formatPrice } from "@/utils/utils"
import { motion } from "framer-motion"
import { Eye, Heart, ShoppingCart, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useMemo } from "react"

interface IProps {
  product: IProduct,
  viewMode?: "grid" | "list"
  favorites?: number[]
  toggleFavorite?: (id: number) => void
}

const CardProduct = (props: IProps) => {
  const { product, viewMode = "grid", favorites, toggleFavorite } = props

  const getRandomNumber = useMemo(() => {
    const random = Math.floor(Math.random() * 1000) + 1
    return random
  }, [])

  return (
    <motion.div
      key={product.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow ${
        viewMode === "list" ? "flex gap-4 p-4" : "overflow-hidden"
      }`}
    >
      <div className={`relative ${viewMode === "list" ? "w-32 h-32 flex-shrink-0" : ""}`}>
        <Image
          src={product?.images && product?.images[0]?.src || "/placeholder.svg"}
          alt={product.name}
          width={300}
          height={300}
          className={`object-cover ${viewMode === "list" ? "w-full h-full rounded-lg" : "w-full h-48"}`}
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            Bán chạy
          </span>

          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            Mới
          </span>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => toggleFavorite?.(product.id)}
            className={`p-2 rounded-full shadow-md transition-colors ${
              favorites?.includes(product.id)
                ? "bg-red-500 text-white"
                : "bg-white text-gray-600 hover:text-red-500"
            }`}
          >
            <Heart className="w-4 h-4" />
          </button>
          <button className="p-2 bg-white text-gray-600 hover:text-gray-900 rounded-full shadow-md transition-colors">
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Discount Badge */}
        {product.sale_price && (
          <div className="absolute bottom-2 left-2">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded font-medium">
              -{Math.round((1 - product.sale_price / product.price) * 100)}%
            </span>
          </div>
        )}
      </div>

      <div className={viewMode === "list" ? "flex-1" : "p-4"}>
        <Link href={`/san-pham/${product.slug}-${product.id}`} className="block mb-2">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          <div dangerouslySetInnerHTML={{ __html: product.description }} />
        </p>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(5.6) ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            4.6 ({getRandomNumber})
          </span>
          {/* <span className="text-sm text-gray-500 ml-auto">1kg</span> */}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-lg font-bold" style={{ color: "oklch(.577 .245 27.325)" }}>
              {formatPrice(product.price)}
            </span>
            {product.sale_price && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {formatPrice(product.sale_price)}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <Link
          href={`tel:0388700628`}
          className="w-full text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center font-medium cursor-pointer"
          style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Liên hệ
        </Link>
      </div>
    </motion.div>
  )
}

export default CardProduct