"use client"

import { useEffect, useRef, useState } from "react"

export default function SlideIn({
  children,
  direction = "left",
  className = "",
}: {
  children: React.ReactNode
  direction?: "left" | "right"
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const initial =
    direction === "left"
      ? "opacity-0 -translate-x-10"
      : "opacity-0 translate-x-10"

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-700 ease-out
        motion-reduce:transition-none
        ${visible ? "opacity-100 translate-x-0" : initial}
        ${className}
      `}
    >
      {children}
    </div>
  )
}