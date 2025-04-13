'use client'
import { useAppContext } from "@/context/app.context"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Phone, X, ArrowRight } from "lucide-react"
import Link from "next/link"


const AppHeader = () => {
  const { activeHeader, scrollHomePage, isMenuOpen, setIsMenuOpen } = useAppContext()
  // const gg = [
  //   { name: "Trang chủ", href: "#home" },
  //   { name: "Giới thiệu", href: "#about" },
  //   { name: "Sản phẩm", href: "#products" },
  //   { name: "Đánh giá", href: "#testimonials" },
  //   { name: "Liên hệ", href: "#contact" },
  //   { name: "Bài viết", href: "/blogs" },
  // ]
  // console.log('🚀 ~ AppHeader ~ gg:', gg[0].href.substring(1))

  return (
    <header
      className={`fixed w-full z-50 bg-white transition-all duration-300 ${scrollHomePage > 30 ? "bg-white shadow-md py-2" : "bg-transparent py-4"}`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-2 z-20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center"
          >
            <span className="text-white font-bold">FM</span>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl font-bold text-red-600"
          >
            FreshMeat
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {[
              { name: "Trang chủ", href: "#home" },
              { name: "Giới thiệu", href: "#about" },
              { name: "Sản phẩm", href: "#products" },
              { name: "Đánh giá", href: "#testimonials" },
              { name: "Liên hệ", href: "#contact" },
              { name: "Bài viết", href: "/blogs" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`text-gray-700 hover:text-red-600 transition-colors relative ${activeHeader === item.href.substring(1) ? "text-red-600 font-medium" : ""}`}
                >
                  {item.name}
                  {activeHeader === item.href.substring(1) && (
                    <motion.span
                      layoutId="activeHeader"
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-600"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 z-20">
          <Link href="tel:0388700628" className="hidden md:flex items-center gap-2 text-red-600">
            <Phone size={18} />
            <span className="font-medium">0388700628</span>
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-full bg-red-50 text-red-600 z-20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 bg-white z-10 pt-20"
          >
            <div className="container mx-auto px-4">
              <ul className="flex flex-col space-y-4 py-6">
                {[
                  { name: "Trang chủ", href: "#home", icon: <ArrowRight size={18} /> },
                  { name: "Giới thiệu", href: "#about", icon: <ArrowRight size={18} /> },
                  { name: "Sản phẩm", href: "#products", icon: <ArrowRight size={18} /> },
                  { name: "Đánh giá", href: "#testimonials", icon: <ArrowRight size={18} /> },
                  { name: "Liên hệ", href: "#contact", icon: <ArrowRight size={18} /> },
                ].map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center justify-between text-lg py-2 border-b border-gray-100"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span
                        className={
                          activeHeader === item.href.substring(1) ? "text-red-600 font-medium" : "text-gray-700"
                        }
                      >
                        {item.name}
                      </span>
                      <span className="text-red-600">{item.icon}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 py-4 border-t border-gray-100">
                <Link
                  href="#contact"
                  className="flex items-center gap-3 text-red-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone size={18} />
                  <span>0388700628</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default AppHeader