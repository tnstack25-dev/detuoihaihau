'use client'
import { useProductContext } from '@/context/product.context'
import { Award, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

const ImageProduct = () => {
  const { product } = useProductContext()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const nextImage = () => {
    if (product && product.images && product.images.length > 0) {
      setSelectedImageIndex((prev) => (prev + 1) % (product?.images?.length || 1))
    }
  }

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + (product?.images?.length || 1)) % (product?.images?.length || 1))
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative bg-white rounded-lg overflow-hidden shadow-sm">
        <div className="aspect-square relative">
          <Image
            src={product?.images?.[selectedImageIndex]?.src || "/placeholder.svg"}
            alt={product?.images?.[selectedImageIndex]?.alt || "Product Image"}
            fill
            sizes="auto"
            className="object-cover"
          />

          {/* Navigation Arrows */}
          {(product?.images?.length ?? 0) > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">

                <span className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-full font-medium flex items-center">
                  <Award className="w-4 h-4 mr-1" />
                  Bán chạy
                </span>
                <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-medium">Mới</span>

              {product?.regular_price && (
                <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                  -{Math.round((1 - product.price / product.regular_price) * 100)}%
                </span>
              )}
            </div>
        </div>
      </div>

      {/* Thumbnail Images */}
      {(product?.images?.length ?? 0) > 1 && (
        <div className="flex space-x-2 overflow-x-auto">
          {product?.images?.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                selectedImageIndex === index ? "border-orange-500" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={`${product.name} ${index + 1}`}
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ImageProduct