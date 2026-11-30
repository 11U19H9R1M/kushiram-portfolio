import { useEffect, useRef } from 'react'

export function Reveal({ children, className = '', delay = 0, as: Element = 'div', ...elementProps }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      node.classList.add('is-visible')
      return undefined
    }
    document.documentElement.classList.add('reveal-enabled')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add('is-visible'); observer.unobserve(node) }
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <Element {...elementProps} ref={ref} className={`reveal ${className}`} style={{ ...elementProps.style, '--reveal-delay': `${delay}ms` }}>{children}</Element>
}
