import { motion } from "framer-motion"
import { Phone } from "lucide-react"

const FloatingButtons = () => {
  return (
    <motion.div
    className="fixed bottom-6 right-6 md:hidden z-40 flex flex-col gap-3"
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1, type: "spring" }}
  >
    {/* Zalo button */}
    <motion.a
      href="https://zalo.me/0123456789"
      target="_blank"
      rel="noopener noreferrer"
      className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative">
        {/* Zalo icon */}
        <svg width="24" height="24" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M60 110C87.6142 110 110 87.6142 110 60C110 32.3858 87.6142 10 60 10C32.3858 10 10 32.3858 10 60C10 87.6142 32.3858 110 60 110Z"
            fill="white"
          />
          <path
            d="M60.8 72.2H49.6C49.6 72.2 44.5 73 42.7 68.2C42.7 68.2 41.5 65.7 40.2 64.5C40.2 64.5 39.3 63.3 37.5 64.1C37.5 64.1 36.2 64.7 36.7 66.2C36.7 66.2 41.6 76.8 49.8 76.8H60.8V83.2C60.8 83.2 60.7 85.4 58.5 85.4H49.6C49.6 85.4 38.4 85.9 30.3 76.5C30.3 76.5 23.5 68.4 23.5 60.1C23.5 60.1 22.9 48.8 33.5 41.1C33.5 41.1 39.9 36.3 48.8 36.3H60.8C60.8 36.3 62.7 36.2 62.7 34.3V28.5C62.7 28.5 62.5 26.8 64.3 26.3C64.3 26.3 65.7 25.8 66.5 27.1L78.5 43.5C78.5 43.5 79.3 44.7 78.1 45.6C78.1 45.6 77.3 46.3 76.2 45.6L67.5 34.3C67.5 34.3 66.7 33.1 65.2 33.8C65.2 33.8 64.2 34.3 64.2 35.6V41.1C64.2 41.1 64.2 43.3 62 43.3H48.8C48.8 43.3 40.2 43.4 35.1 49.8C35.1 49.8 30.3 55.5 30.3 60.1C30.3 60.1 30.1 67.1 35.1 72.2C35.1 72.2 39.9 77.9 49.6 77.9H58.5C58.5 77.9 60.8 77.7 60.8 75.5V72.2Z"
            fill="#0068FF"
          />
          <path
            d="M93.5 56.5C93.5 56.5 94.7 57.7 93.5 59.2L81.5 75.5C81.5 75.5 80.5 76.8 79.1 75.9C79.1 75.9 78.1 75.2 78.1 73.6V68.2C78.1 68.2 78.3 66.1 76.1 66.1H64.2C64.2 66.1 55.5 66.1 50.4 60.1C50.4 60.1 46.5 55.5 46.5 49.8C46.5 49.8 46.5 43.4 50.4 38.7C50.4 38.7 55.3 32.7 64.2 32.7H76.1C76.1 32.7 78.1 32.7 78.1 30.5V26.3C78.1 26.3 77.9 24.1 80.1 24.1C80.1 24.1 81.5 24.1 82.3 25.6L93.5 41.1C93.5 41.1 94.7 42.6 93.5 43.4C93.5 43.4 92.3 44.9 91.1 43.4L82.3 30.5C82.3 30.5 81.5 29 80.1 29.8C80.1 29.8 78.9 30.5 78.9 32V36.3C78.9 36.3 79.1 38.4 76.9 38.4H64.2C64.2 38.4 57.7 38.4 53.8 43.4C53.8 43.4 50.4 47.7 50.4 52.7C50.4 52.7 50.4 57.7 53.8 61.5C53.8 61.5 57.7 66.1 64.2 66.1H76.1C76.1 66.1 78.1 66.1 78.1 68.2V73.6C78.1 73.6 78.1 75.5 79.9 74.8C79.9 74.8 81.1 74.3 81.9 73.2L92.3 58.5C92.3 58.5 93.1 57.3 91.9 56.5C91.9 56.5 90.7 55.8 89.9 56.5L84.9 63.8C84.9 63.8 84.1 64.6 83.3 63.8C83.3 63.8 82.5 63 83.3 61.9L89.9 52.7C89.9 52.7 90.7 51.5 89.5 50.6C89.5 50.6 88.3 49.8 87.5 50.6L82.5 58C82.5 58 81.7 58.8 80.9 58C80.9 58 80.1 57.3 80.9 56.1L87.5 46.9C87.5 46.9 88.3 45.7 87.1 44.9C87.1 44.9 85.9 44.1 85.1 44.9L80.1 52.3C80.1 52.3 79.3 53.1 78.5 52.3C78.5 52.3 77.7 51.5 78.5 50.4L85.1 41.1C85.1 41.1 85.9 39.9 84.7 39.1C84.7 39.1 83.5 38.4 82.7 39.1L76.9 47.7C76.9 47.7 76.1 48.4 75.3 47.7C75.3 47.7 74.5 46.9 75.3 45.7L82.7 35.6C82.7 35.6 83.5 34.3 82.3 33.6C82.3 33.6 81.1 32.8 80.3 33.6L73.7 43.4C73.7 43.4 72.9 44.1 72.1 43.4C72.1 43.4 71.3 42.6 72.1 41.5L80.3 29.8"
            fill="#0068FF"
          />
        </svg>

        {/* Pulse animation */}
        <motion.span
          className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
          }}
        />
      </div>
    </motion.a>

    {/* Phone button with attention-grabbing animation */}
    <motion.a
      href="tel:0123456789"
      className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, 5, -5, 5, 0],
      }}
      transition={{
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "loop",
      }}
    >
      <Phone size={24} />
    </motion.a>
  </motion.div>
  )
}

export default FloatingButtons