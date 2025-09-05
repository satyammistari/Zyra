"use client"

import { useState, useEffect } from "react"

const phrases = ["Instant", "Unique Items", "Fast Delivery", "LLM based Best Gift Recommender"]

export function TypingAnimation({
  phrases = [
    "Instant",
    "Unique Items",
    "Fast Delivery",
  ],
  typingDelayMs = 100,
  deletingDelayMs = 50,
  holdMs = 2000,
  className,
}: {
  phrases?: string[]
  typingDelayMs?: number
  deletingDelayMs?: number
  holdMs?: number
  className?: string
}) {
  const [currentPhrase, setCurrentPhrase] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = phrases[currentPhrase]

        if (isDeleting) {
          setCurrentText(current.substring(0, currentText.length - 1))
        } else {
          setCurrentText(current.substring(0, currentText.length + 1))
        }

        if (!isDeleting && currentText === current) {
          setTimeout(() => setIsDeleting(true), holdMs)
        } else if (isDeleting && currentText === "") {
          setIsDeleting(false)
          setCurrentPhrase((prev) => (prev + 1) % phrases.length)
        }
      },
      isDeleting ? deletingDelayMs : typingDelayMs,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentPhrase])

  return (
    <span className={"text-primary font-semibold " + (className ?? "") }>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
