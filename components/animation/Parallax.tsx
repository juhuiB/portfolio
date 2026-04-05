"use client"

import { useEffect, useState } from "react"

export default function Parallax({
  children,
  speed = 0.2,
}: {
  children: React.ReactNode
  speed?: number
}) {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * speed)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [speed])

  return (
    <div
      style={{ transform: `translateY(${offset}px)` }}
      className="will-change-transform"
    >
      {children}
    </div>
  )
}