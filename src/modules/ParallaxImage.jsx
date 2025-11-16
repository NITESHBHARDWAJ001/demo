import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function ParallaxImage({ src, alt, height = 380, strength = 40, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength])

  return (
    <div ref={ref} className={`overflow-hidden rounded-2xl ${className}`} style={{ height }}>
      <motion.img src={src} alt={alt} style={{ y }} className="h-full w-full object-cover" />
    </div>
  )
}
