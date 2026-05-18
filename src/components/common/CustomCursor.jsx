import React, { useEffect, useState } from 'react'

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [follower, setFollower] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)

    let animFrame
    let fx = -100, fy = -100
    const animate = () => {
      fx += (pos.x - fx) * 0.12
      fy += (pos.y - fy) * 0.12
      setFollower({ x: fx, y: fy })
      animFrame = requestAnimationFrame(animate)
    }
    animFrame = requestAnimationFrame(animate)

    const addHover = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', () => setHovering(true))
        el.addEventListener('mouseleave', () => setHovering(false))
      })
    }
    addHover()

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(animFrame)
    }
  }, [pos.x, pos.y])

  // Hide on mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null

  return (
    <>
      <div
        className={`custom-cursor ${hovering ? 'hovering' : ''}`}
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        className={`custom-cursor-follower ${hovering ? 'hovering' : ''}`}
        style={{ left: follower.x, top: follower.y }}
      />
    </>
  )
}

export default CustomCursor
