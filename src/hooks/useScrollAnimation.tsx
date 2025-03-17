import { useInView } from "framer-motion"
import { motion } from "framer-motion"
import { useCallback, useRef } from "react"

export const useScrollAnimation = () => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const variants = useCallback(
    () => ({
      hidden: { opacity: 0, y: 50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
        },
      },
    }),
    [],
  )

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const animation = motion.div

  return {
    ref,
    variants: variants(),
    initial: "hidden",
    animate: isInView ? "visible" : "hidden",
    transition: {
      duration: 0.5,
    },
    // Component: animation,
  }
}