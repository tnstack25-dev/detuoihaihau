'use client'
import { useProductContext } from '@/context/product.context'
import { IProduct, IVariant } from '@/types/product'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  CircleDollarSign,
  Eye, Heart, MessageCircle, Minus, Phone, Plus, RotateCcw, Share2, Shield, ShoppingCart, Star, Truck
} from 'lucide-react'
import Link from 'next/link'

interface IProps {
  productInfo: IProduct
  productVariants: IVariant[]
}

const InfoProduct = (props: IProps) => {
  const { productInfo, productVariants } = props
  const { setProduct, setVariants } = useProductContext()
  const [isFavorite, setIsFavorite] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<IVariant | null>(null)


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= productInfo.stock_quantity!) {
      setQuantity(newQuantity)
    }
  }

  useEffect(() => {
    if (productVariants && productVariants.length > 0) {
      setVariants(productVariants)
      setSelectedVariant(productVariants[0])
    }
    if (productInfo) {
      setProduct(productInfo)
    }
  }, [productInfo, setProduct, setVariants, productVariants])

  return (
    <div className="space-y-6">
      {/* Title and Rating */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{productInfo.name}</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(4.5) ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
            <span className="ml-2 text-lg font-medium text-gray-900">{4.5}</span>
          </div>
          <span className="text-gray-600">(500 đánh giá)</span>

          <div className="flex items-center space-x-1 text-gray-500">
            <Eye className="w-4 h-4" />
            <span>2.1k lượt xem</span>
          </div>
        </div>
      </div>


      {/* Price */}
      <div className="border-t border-b border-gray-200 py-6">
        <div className="flex items-baseline space-x-3">
          <span className="text-3xl font-bold" style={{ color: "oklch(.577 .245 27.325)" }}>
            {
              selectedVariant
                ? formatPrice(selectedVariant.price)
                : productInfo.price && productInfo.price > 0
                  ? formatPrice(productInfo.price)
                  : "Liên hệ"
            }
          </span>
          {productInfo.regular_price && (
            <span className="text-xl text-gray-500 line-through">{formatPrice(productInfo.regular_price)}</span>
          )}

          {selectedVariant?.regular_price && (
            <span className="text-xl text-gray-500 line-through">{formatPrice(selectedVariant.regular_price)}</span>
          )}
          {/* <span className="text-gray-600">/ 1kg</span> */}
        </div>
        <p className="text-sm text-gray-500 mt-1">Giá đã bao gồm VAT</p>
      </div>

      {
        selectedVariant && selectedVariant.attributes.length > 0 && (
          <div className="">
            <label className="block text-sm font-medium text-gray-500 mb-2">Chọn trọng lượng:</label>
            <select
              value={selectedVariant?.id}
              onChange={(e) => {
                const variant = productVariants.find((v) => v.id === Number(e.target.value))
                if (variant) {
                  setSelectedVariant(variant)
                  setQuantity(1)
                }
              }}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              {
                productVariants.map((variant) => (
                  <option key={variant.id} value={variant.id} disabled={variant.stock_quantity === 0}>
                    {variant.attributes.find(attr => attr.name === 'Trọng lượng')?.option} - {formatPrice(variant.price)}
                    {variant.regular_price && ` (Tiết kiệm ${formatPrice(Number(variant.regular_price) - Number(variant.price))})`}
                    {variant.stock_quantity === 0 && " - Hết hàng"}
                  </option>
                ))
              }
            </select>
          </div>
        )
      }

      {/* Stock Status */}
      <div className="flex items-center space-x-2 border-t border-gray-200 pt-6">
        {productInfo.stock_status === "instock" ? (
          <>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-green-600 font-medium">Còn hàng</span>
            <span className="text-gray-500">
              ({selectedVariant?.stock_quantity ? selectedVariant.stock_quantity : productInfo.stock_quantity} sản phẩm có sẵn)
            </span>
          </>
        ) : (
          <>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-red-600 font-medium">Hết hàng</span>
          </>
        )}
      </div>

      {/* Description */}
      <div>
        <p className="text-gray-700 leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: productInfo.short_description }} />
        </p>
      </div>

      {/* Quantity and Add to Cart */}
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <span className="text-gray-700 font-medium">Số lượng:</span>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-4 py-2 font-medium min-w-[60px] text-center">{quantity}</span>
            <button
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= (selectedVariant?.stock_quantity || productInfo.stock_quantity || 0)}
              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex space-x-4 flex-col gap-4 sm:flex-row">
          <Link
            href={"tel:0388700628"}
            // disabled={productInfo.stock_status !== "instock"}
            className="flex-1 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity cursor-pointer"
            style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {/* Thêm vào giỏ hàng */}
            Liên hệ
          </Link>

          <button
            className="flex-1 text-white bg-green-500 py-3 px-6 rounded-lg font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity cursor-pointer"
          >
            <CircleDollarSign className="w-5 h-5 mr-2" />
            Mua ngay
          </button>
          <div className=" flex items-center space-x-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-3 rounded-lg border-2 transition-all ${
                isFavorite
                  ? "border-red-500 bg-red-50 text-red-500"
                  : "border-gray-300 hover:border-gray-400 text-gray-600"
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
            </button>

            <button className="p-3 rounded-lg border-2 border-gray-300 hover:border-gray-400 text-gray-600 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-4 pt-6">
        {[
          {
            icon: Shield,
            title: "Đảm bảo chất lượng",
            subtitle: "100% tươi ngon",
            color: "text-green-500",
            bg: "bg-green-50",
          },
          {
            icon: Truck,
            title: "Giao hàng nhanh",
            subtitle: "Trong 2-4 giờ",
            color: "text-blue-500",
            bg: "bg-blue-50",
          },
          {
            icon: RotateCcw,
            title: "Đổi trả dễ dàng",
            subtitle: "Trong 24 giờ",
            color: "text-orange-500",
            bg: "bg-orange-50",
          },
        ].map((badge, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`text-center p-4 rounded-xl ${badge.bg} border border-gray-100`}
          >
            <badge.icon className={`w-8 h-8 mx-auto mb-2 ${badge.color}`} />
            <p className="text-sm font-semibold text-gray-900">{badge.title}</p>
            <p className="text-xs text-gray-600">{badge.subtitle}</p>
          </motion.div>
        ))}
      </div>

      {/* Contact */}
      <div className="bg-gray-100 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-2">Cần tư vấn hoặc đặt hàng số lượng lớn?</h3>
        <div className="flex space-x-4">
          <a
            href="tel:0388700628"
            className="flex items-center space-x-2 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
          >
            <Phone className="w-4 h-4" />
            <span>Gọi ngay</span>
          </a>
          <button className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span>Chat</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default InfoProduct