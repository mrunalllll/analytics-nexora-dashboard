import { animate, useMotionValue } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function AnimatedNumber({ value, format }) {
  const progress = useMotionValue(0)
  const [display, setDisplay] = useState(() => format(0))

  useEffect(() => {
    const controls = animate(progress, value, { duration: 1, ease: [0.22, 1, 0.36, 1] })
    const stopListening = progress.on('change', (latest) => setDisplay(format(latest)))
    return () => {
      controls.stop()
      stopListening()
    }
    // format is a stable module-level function at every call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <span className="numeric">{display}</span>
}
