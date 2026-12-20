import { Variants } from "framer-motion"

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 20 }
}

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Animation configuration presets
export const animationConfig = {
  fast: { duration: 0.3 },
  normal: { duration: 0.6 },
  slow: { duration: 0.9 },
  easeOut: { ease: "easeOut" },
  spring: { type: "spring", stiffness: 100, damping: 10 }
}
