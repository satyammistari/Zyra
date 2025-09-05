"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface FloatingLogosProps {
  companies: string[]
  interval?: number
  className?: string
}

export function FloatingLogos({
  companies,
  interval = 3000,
  className,
}: FloatingLogosProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (companies.length <= 1) return

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % companies.length)
    }, interval)

    return () => clearInterval(timer)
  }, [companies, interval])

  if (companies.length === 0) return null

  const currentCompany = companies[currentIndex]

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={`company-${currentIndex}`}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.9 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-4xl font-bold text-white michroma-regular tracking-wider drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
        >
          {currentCompany}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
