"use client"

import { MotionConfig } from "framer-motion"

// Framer Motion ignores the CSS reduced-motion rule in globals.css; this makes every
// motion component drop transform animations when the user asks for reduced motion.
export const MotionProvider = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion='user'>{children}</MotionConfig>
)
