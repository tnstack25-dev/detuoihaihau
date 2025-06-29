'use client'

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, X } from "lucide-react"

const PhoneCTAButton = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isHovered, setIsHovered] = useState<boolean>(false)

  return (
    <div className="relative mb-5">
      {/* Popup message when button is clicked */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute bottom-20 left-0 bg-white rounded-lg shadow-xl p-4 w-64 border border-green-100"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800">Gọi cho chúng tôi</h3>
              <button onClick={() => setIsOpen(false)} className="hover:cursor-pointer text-gray-500 hover:text-gray-700">
                <X size={16} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-3">Bạn cần hỗ trợ ngay? Hãy gọi cho chúng tôi.</p>
            <motion.button
              className="w-full bg-green-500 hover:bg-green-600 hover:cursor-pointer text-white py-2 rounded-lg transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.open("tel:0388700628", "_self")}
            >
              Gọi ngay: 0388 700 628
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Phone CTA button */}
      <motion.div
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      >
        <motion.button
          className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ boxShadow: "0 0 0 0 rgba(74, 222, 128, 0.5)" }}
          animate={{
            boxShadow: isHovered ? "0 0 0 15px rgba(74, 222, 128, 0)" : "0 0 0 0 rgba(74, 222, 128, 0.5)",
          }}
          transition={{
            boxShadow: {
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
            },
          }}
        >
          {/* Multiple ripple effect circles */}
          <motion.div
            className="absolute inset-0 rounded-full bg-green-400 opacity-40"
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
            className="absolute inset-0 rounded-full bg-green-400 opacity-30"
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

          <motion.div
            className="absolute inset-0 rounded-full bg-green-400 opacity-20"
            initial={{ scale: 0.9 }}
            animate={{
              scale: [0.9, 1.4, 0.9],
              opacity: [0.2, 0, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              delay: 0.6,
            }}
          />

          {/* Inner glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-green-300 opacity-50 blur-md"
            animate={{
              scale: [0.85, 1.05, 0.85],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
            }}
          />

          {/* Phone icon */}
          <motion.div
            className="relative z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-inner"
            animate={{
              boxShadow: isHovered
                ? "inset 0 0 6px rgba(0, 0, 0, 0.3), 0 0 10px rgba(255, 255, 255, 0.8)"
                : "inset 0 0 3px rgba(0, 0, 0, 0.2), 0 0 5px rgba(255, 255, 255, 0.5)",
            }}
          >
            <motion.div
              animate={{
                scale: isHovered ? [1, 1.1, 1] : 1,
              }}
              transition={{
                duration: 0.5,
                repeat: isHovered ? Number.POSITIVE_INFINITY : 0,
                repeatType: "loop",
              }}
            >
              <Phone className="h-5 w-5 text-green-500" />
            </motion.div>
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  )
}

export default PhoneCTAButton