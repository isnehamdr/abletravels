'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once, client-side only
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Scroll-in wrapper. Plays once when it enters the screen, never replays or reverses.
 * stagger = animate the direct children one after another instead of the wrapper.
 */
export default function Reveal({ children, className = '', stagger = false, y = 36, as: Tag = 'div' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia(el)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tween = gsap.from(stagger ? el.children : el, {
        y,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: stagger ? 0.1 : 0,
        paused: true,
      })
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => tween.play(),
      })
      return () => {
        st.kill()
        tween.kill()
      }
    })

    return () => mm.revert()
  }, [stagger, y])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
