"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Plus,
  Minus,
  Shield,
  Truck,
  RotateCcw,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Check,
  Award,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  rating: number
  reviewCount: number
  weight: string
  description: string
  longDescription: string
  specifications: { [key: string]: string }
  isNew?: boolean
  isBestSeller?: boolean
  inStock: boolean
  stockCount: number
}

interface Review {
  id: number
  userName: string
  rating: number
  comment: string
  date: string
  verified: boolean
}

const product: Product = {
  id: 1,
  name: "Thịt dê tươi thăn nội",
  price: 320000,
  originalPrice: 350000,
  images: [
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
  ],
  category: "thit-de-tuoi",
  rating: 4.8,
  reviewCount: 124,
  weight: "1kg",
  description: "Thịt dê tươi thăn nội chất lượng cao, thịt mềm, ngọt tự nhiên",
  longDescription:
    "Thịt dê tươi thăn nội được chọn lọc từ những con dê khỏe mạnh, nuôi tại các trang trại uy tín ở Hải Hậu. Thịt có màu đỏ tươi tự nhiên, thớ thịt mềm, ngọt và thơm đặc trưng. Sản phẩm được xử lý và đóng gói theo quy trình vệ sinh an toàn thực phẩm, đảm bảo chất lượng tốt nhất đến tay người tiêu dùng.",
  specifications: {
    "Xuất xứ": "Hải Hậu, Nam Định",
    "Khối lượng": "1kg ± 50g",
    "Bảo quản": "Ngăn mát tủ lạnh 0-4°C",
    "Hạn sử dụng": "3 ngày kể từ ngày sản xuất",
    "Đóng gói": "Túi PA/PE an toàn thực phẩm",
    "Chứng nhận": "VSATTP, HACCP",
  },
  isBestSeller: true,
  inStock: true,
  stockCount: 25,
}

const reviews: Review[] = [
  {
    id: 1,
    userName: "Nguyễn Văn A",
    rating: 5,
    comment: "Thịt dê rất tươi ngon, thơm và mềm. Gia đình tôi rất hài lòng với chất lượng sản phẩm.",
    date: "2024-01-15",
    verified: true,
  },
  {
    id: 2,
    userName: "Trần Thị B",
    rating: 4,
    comment: "Chất lượng tốt, giao hàng nhanh. Sẽ mua lại lần sau.",
    date: "2024-01-10",
    verified: true,
  },
  {
    id: 3,
    userName: "Lê Văn C",
    rating: 5,
    comment: "Thịt dê ngon, không tanh, nấu canh rất ngọt nước. Recommend!",
    date: "2024-01-08",
    verified: false,
  },
]

const relatedProducts = [
  {
    id: 2,
    name: "Thịt dê tươi nạc vai",
    price: 280000,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: 3,
    name: "Xương dê tươi nấu canh",
    price: 120000,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: 4,
    name: "Thịt dê tươi ba chỉ",
    price: 300000,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.9,
    reviewCount: 203,
  },
]

const ProductDetailPage = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeTab, setActiveTab] = useState("description")

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
      setQuantity(newQuantity)
    }
  }

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-gray-900">
            Trang chủ
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gray-900">
            Sản phẩm
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại danh sách sản phẩm
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="aspect-square relative">
                <Image
                  src={product.images[selectedImageIndex] || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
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
                  {product.isBestSeller && (
                    <span className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-full font-medium flex items-center">
                      <Award className="w-4 h-4 mr-1" />
                      Bán chạy
                    </span>
                  )}
                  {product.isNew && (
                    <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-medium">Mới</span>
                  )}
                  {product.originalPrice && (
                    <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index ? "border-orange-500" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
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

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-lg font-medium text-gray-900">{product.rating}</span>
                </div>
                <span className="text-gray-600">({product.reviewCount} đánh giá)</span>
              </div>
            </div>

            {/* Price */}
            <div className="border-t border-b border-gray-200 py-6">
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-bold" style={{ color: "oklch(.577 .245 27.325)" }}>
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                )}
                <span className="text-gray-600">/ {product.weight}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">Giá đã bao gồm VAT</p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              {product.inStock ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 font-medium">Còn hàng</span>
                  <span className="text-gray-500">({product.stockCount} sản phẩm có sẵn)</span>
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
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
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
                    disabled={quantity >= product.stockCount}
                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  disabled={!product.inStock}
                  className="flex-1 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Thêm vào giỏ hàng
                </button>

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

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p className="text-sm font-medium text-gray-900">Đảm bảo chất lượng</p>
                <p className="text-xs text-gray-500">100% tươi ngon</p>
              </div>
              <div className="text-center">
                <Truck className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <p className="text-sm font-medium text-gray-900">Giao hàng nhanh</p>
                <p className="text-xs text-gray-500">Trong 2-4 giờ</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <p className="text-sm font-medium text-gray-900">Đổi trả dễ dàng</p>
                <p className="text-xs text-gray-500">Trong 24 giờ</p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-100 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Cần tư vấn?</h3>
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
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "description", label: "Mô tả sản phẩm" },
                { id: "specifications", label: "Thông số kỹ thuật" },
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
                  <p className="text-gray-700 leading-relaxed">{product.longDescription}</p>
                </motion.div>
              )}

              {activeTab === "specifications" && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông số kỹ thuật</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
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
                                {review.userName.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{review.userName}</p>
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
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <p className="text-gray-700 ml-13">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Sản phẩm liên quan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="aspect-square relative">
                  <Image
                    src={relatedProduct.image || "/placeholder.svg"}
                    alt={relatedProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(relatedProduct.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({relatedProduct.reviewCount})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold" style={{ color: "oklch(.577 .245 27.325)" }}>
                      {formatPrice(relatedProduct.price)}
                    </span>
                    <button
                      className="text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
                    >
                      Xem chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage