"use client"
import { useAppContext } from "@/context/app.context"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Phone, X, ArrowRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

const navigationItems = [
  { name: "Trang chủ", href: "/", key: "home" },
  { name: "Giới thiệu", href: "/gioi-thieu", key: "gioi-thieu" },
  { name: "Sản phẩm", href: "/san-pham", key: "san-pham" },
  { name: "Liên hệ", href: "/lien-he", key: "lien-he" },
  { name: "Bài viết", href: "/tin-tuc", key: "tin-tuc" },
]

const AppHeader = () => {
  const { activeHeader, setActiveHeader, scrollHomePage, isMenuOpen, setIsMenuOpen } = useAppContext()
  const pathname = usePathname()

  const handleNavClick = (item: (typeof navigationItems)[0]) => {
    setActiveHeader(item.key)
    setIsMenuOpen(false)
  }

  const isActive = (item: (typeof navigationItems)[0]) => {
    return activeHeader === item.key
  }

  useEffect(() => {
    const activeItem = navigationItems.find(item => item.href === pathname)
    if (activeItem) {
      setActiveHeader(activeItem.key)
    }
  }, [pathname, setActiveHeader])

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrollHomePage > 30 ? "bg-white shadow-md py-2" : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-20" onClick={() => setActiveHeader("home")}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center"
          >
            <span className="text-white font-bold">KHL</span>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl font-bold text-red-600"
          >
            Khương Hải Linh
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {navigationItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={() => handleNavClick(item)}
                  className={`text-gray-700 hover:text-red-600 transition-colors relative ${
                    isActive(item) ? "text-red-600 font-medium" : ""
                  }`}
                >
                  {item.name}
                  {isActive(item) && (
                    <motion.span
                      layoutId="activeHeader"
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-600"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 z-20">
          <Link
            href="tel:0388700628"
            className="hidden md:flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors"
          >
            <Phone size={18} />
            <span className="font-medium">0388 700 628</span>
          </Link>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden p-2 rounded-full bg-red-50 text-red-600 z-20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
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
                {navigationItems.map((item, index) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center justify-between text-lg py-3 border-b border-gray-100 group"
                      onClick={() => handleNavClick(item)}
                    >
                      <span
                        className={`transition-colors ${
                          isActive(item) ? "text-red-600 font-medium" : "text-gray-700 group-hover:text-red-600"
                        }`}
                      >
                        {item.name}
                      </span>
                      <motion.span
                        className={`transition-colors ${isActive(item) ? "text-red-600" : "text-gray-400 group-hover:text-red-600"}`}
                        animate={{ x: isActive(item) ? 5 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight size={18} />
                      </motion.span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="mt-6 py-4 border-t border-gray-100"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="tel:0388700628"
                  className="flex items-center gap-3 text-red-600 font-medium hover:text-red-700 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone size={18} />
                  <span>0388 700 628</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default AppHeader
