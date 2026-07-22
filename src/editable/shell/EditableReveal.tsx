'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'

export function EditableReveal({ children, index = 0, className = '' }: { children: ReactNode; index?: number; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setMounted(true)
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const stateClass = mounted ? (visible ? 'is-visible' : 'is-waiting') : ''

  return (
    <div
      ref={ref}
      className={`editable-reveal ${stateClass} ${className}`}
      style={{ '--editable-reveal-delay': `${Math.min(index, 10) * 80}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
