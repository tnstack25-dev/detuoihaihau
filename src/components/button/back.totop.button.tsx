"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronUp } from "lucide-react"

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [isHovered, setIsHovered] = useState<boolean>(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 1000) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)

    // Cleanup event listener
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])


  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="relative"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <motion.button
              className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 text-white shadow-lg"
              onClick={scrollToTop}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Cuộn lên đầu trang"
            >
              {/* Ripple effect circles */}
              <motion.div
                className="absolute inset-0 rounded-full bg-purple-400 opacity-40"
                initial={{ scale: 0.9 }}
                animate={{
                  scale: [0.9, 1.2, 0.9],
                  opacity: [0.4, 0, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                }}
              />

              <motion.div
                className="absolute inset-0 rounded-full bg-purple-400 opacity-30"
                initial={{ scale: 0.9 }}
                animate={{
                  scale: [0.9, 1.3, 0.9],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                  delay: 0.3,
                }}
              />

              {/* Inner glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-purple-300 opacity-50 blur-md"
                animate={{
                  scale: [0.85, 1.05, 0.85],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                }}
              />

              {/* Arrow icon */}
              <motion.div
                className="relative z-10 bg-white rounded-full w-9 h-9 flex items-center justify-center shadow-inner"
                animate={{
                  boxShadow: isHovered
                    ? "inset 0 0 6px rgba(0, 0, 0, 0.3), 0 0 10px rgba(255, 255, 255, 0.8)"
                    : "inset 0 0 3px rgba(0, 0, 0, 0.2), 0 0 5px rgba(255, 255, 255, 0.5)",
                }}
              >
                <motion.div
                  animate={{
                    y: isHovered ? [0, -3, 0] : 0,
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: isHovered ? Number.POSITIVE_INFINITY : 0,
                    repeatType: "loop",
                  }}
                >
                  <ChevronUp className="h-5 w-5 text-purple-500" />
                </motion.div>
              </motion.div>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default BackToTopButton