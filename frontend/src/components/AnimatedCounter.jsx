import { animate, useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'

export default function AnimatedCounter({ to = 100, duration = 1.2, format }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (latest) => Math.round(latest))

  useEffect(() => {
    const controls = animate(mv, to, { duration, ease: 'easeOut' })
    return () => controls.stop()
  }, [mv, to, duration])

  return (
    <span>
      {rounded.get() === 0 && to === 0
        ? 0
        : format
          ? format(rounded.get())
          : rounded.get()}
    </span>
  )
}

