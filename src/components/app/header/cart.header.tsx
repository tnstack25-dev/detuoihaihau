'use client'
import { formatPrice } from '@/utils/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, ShoppingCart, User, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface ICartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  weight: string
}

const CartHeader = () => {
  const [isCartOpen, setIsCartOpen] = useState(false)
  // const [searchQuery, setSearchQuery] = useState("")
  const [cartItems, setCartItems] = useState<ICartItem[]>([
    // {
    //   id: 1,
    //   name: "Thịt dê tươi thăn nội",
    //   price: 320000,
    //   quantity: 1,
    //   image: "/placeholder.svg?height=60&width=60",
    //   weight: "1kg",
    // },
    // {
    //   id: 2,
    //   name: "Gan dê tươi",
    //   price: 180000,
    //   quantity: 2,
    //   image: "/placeholder.svg?height=60&width=60",
    //   weight: "500g",
    // },
  ])

  const removeFromCart = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <div className="flex items-center space-x-4 z-20">
      {/* Search Button - Mobile */}
      {/* <div className="hidden lg:flex items-center flex-1 max-w-[250px] mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-gray-50 hover:bg-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div> */}

      {/* Wishlist */}
      {/* <button className="hidden md:block p-2.5 text-gray-600 hover:text-orange-600 transition-colors relative">
        <Heart className="w-5 h-5" />
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
          3
        </span>
      </button> */}

      {/* Cart */}
      <div className="relative">
        <button
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="p-2.5 text-gray-600 hover:text-orange-600 transition-colors relative"
        >
          <ShoppingCart className="w-5 h-5" />
          {getTotalItems() > 0 && (
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
              {getTotalItems()}
            </span>
          )}
        </button>

        {/* Cart Dropdown */}
        <AnimatePresence>
          {isCartOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50"
            >
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 flex items-center">
                  <ShoppingCart className="w-5 h-5 mr-2 text-orange-500" />
                  Giỏ hàng ({getTotalItems()} sản phẩm)
                </h3>
              </div>

              {cartItems.length > 0 ? (
                <>
                  <div className="max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="p-4 border-b border-gray-50 hover:bg-gray-50">
                        <div className="flex items-center space-x-3">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 text-sm truncate">{item.name}</h4>
                            <p className="text-xs text-gray-500">{item.weight}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-orange-600 font-bold text-sm">
                                {formatPrice(item.price)}
                              </span>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                                >
                                  -
                                </button>
                                <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-gray-900">Tổng cộng:</span>
                      <span className="font-bold text-xl text-orange-600">{formatPrice(getTotalPrice())}</span>
                    </div>
                    <div className="space-y-2">
                      <Link
                        href="/cart"
                        className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors text-center block"
                        onClick={() => setIsCartOpen(false)}
                      >
                        Xem giỏ hàng
                      </Link>
                      <Link
                        href="/checkout"
                        className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all text-center block"
                        onClick={() => setIsCartOpen(false)}
                      >
                        Thanh toán ngay
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center">
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 mb-4">Giỏ hàng của bạn đang trống</p>
                  <Link
                    href="/products"
                    className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Mua sắm ngay
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User Account */}
      <button className="hidden lg:block p-2.5 text-gray-600 hover:text-orange-600 transition-colors">
        <User className="w-5 h-5" />
      </button>

      {/* Phone */}
      <Link
        href="tel:0388700628"
        className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-orange-50 to-red-50 px-4 py-2 rounded-full border border-orange-200 text-orange-600 hover:shadow-md transition-all"
      >
        <Phone className="w-4 h-4" />
        <div className="text-left">
          {/* <p className="text-xs text-gray-600">Hotline 24/7</p> */}
          <p className="font-bold text-sm">0388700628</p>
        </div>
      </Link>
    </div>
  )
}

export default CartHeader