"use client"

import React, { useEffect, useRef, useState } from "react"

interface CursorProps {
  size?: number
}

export const Cursor: React.FC<CursorProps> = ({ size = 20 }) => {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const activeSize = isHovering ? size * 3 : size

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setVisible(true)
      
      const targetX = e.clientX - activeSize / 2
      const targetY = e.clientY - activeSize / 2

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
      }
      
      const target = e.target as HTMLElement
      const isClickable = 
        target.tagName?.toLowerCase() === 'a' ||
        target.tagName?.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.closest('[role="button"]') !== null ||
        target.closest('input') !== null ||
        target.closest('textarea') !== null
        
      setIsHovering(isClickable)
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [activeSize])

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-white transition-[width,height,opacity] duration-300 ease-out"
      style={{
        transform: `translate(-100px, -100px)`, // start off-screen
        width: activeSize,
        height: activeSize,
        opacity: visible ? 1 : 0,
        mixBlendMode: "difference"
      }}
      aria-hidden="true"
      suppressHydrationWarning
    />
  )
}

export default Cursor
