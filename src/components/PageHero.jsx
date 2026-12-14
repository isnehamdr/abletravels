'use client'

import React, { useRef, useLayoutEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once, client-side only
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const headingSize = 'text-[clamp(2rem,6.2vw,5.5rem)] leading-[1.05]'

const MaskedWords = ({ text }) => {
  const words = text.split(' ')
  return words.map((word, i) => (
    <React.Fragment key={i}>
      <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] align-bottom">
        <span data-word className="inline-block will-change-transform">
          {word}
        </span>
      </span>
      {i < words.length - 1 && ' '}
    </React.Fragment>
  ))
}

/** Inner-page banner: same heading + slanted-stripe image language as the home Hero. */
export default function PageHero({ title, subtitle, text, image = '/images/hero.jpg', crumb, parent }) {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return
    const mm = gsap.matchMedia(sectionRef)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-crumb]', { y: 12, opacity: 0, duration: 0.6 })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 }, '-=0.3')
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .fromTo(
          '[data-img-wrap]',
          { clipPath: 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
          '-=0.7'
        )
        .fromTo('[data-img]', { scale: 1.3 }, { scale: 1.1, duration: 1.5, ease: 'power2.out' }, '<')
        .from('[data-stripe]', { scaleY: 0, transformOrigin: 'top center', duration: 0.9, stagger: 0.12 }, '-=0.8')

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => tl.play(),
      })
      return () => {
        st.kill()
        tl.kill()
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full overflow-x-clip bg-white">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-4 sm:px-8 sm:pb-14 lg:px-12 lg:pb-20 xl:px-16">
        <nav data-crumb aria-label="Breadcrumb" className="marcellus-regular mb-4 text-sm text-gray-500 sm:mb-6 sm:text-base">
          <Link href="/" className="transition-colors hover:text-[#e58c0c]">
            Home
          </Link>
          <span className="mx-2 text-gray-300">/</span>
          {parent && (
            <>
              <Link href={parent.href} className="transition-colors hover:text-[#e58c0c]">
                {parent.label}
              </Link>
              <span className="mx-2 text-gray-300">/</span>
            </>
          )}
          <span className="text-[#04653b]">{crumb || title}</span>
        </nav>

        <div className="marcellus-regular font-medium">
          <h1 className={`${headingSize} text-black`}>
            <MaskedWords text={title} />
          </h1>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-8">
            {subtitle && (
              <p className={`${headingSize} shrink-0 text-black`}>
                <MaskedWords text={subtitle} />
              </p>
            )}
            {text && (
              <p
                data-para
                className="max-w-md pb-1 font-serif text-sm leading-[1.6] text-gray-500 sm:max-w-lg sm:text-base lg:max-w-[34rem] lg:pb-3 xl:text-[16.5px]"
              >
                {text}
              </p>
            )}
          </div>
        </div>

        <div
          data-img-wrap
          className="relative mt-6 h-[200px] w-full overflow-hidden rounded-2xl sm:mt-8 sm:rounded-[2rem] sm:h-[280px] md:h-[340px] lg:h-[380px] xl:h-[420px]"
        >
          <Image
            data-img
            src={image}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover will-change-transform"
          />
          {['left-[60%]', 'left-[76%]', 'left-[93%]'].map((pos) => (
            <span key={pos} data-stripe className={`absolute -top-2 bottom-[-8px] ${pos} w-[3%] sm:w-[2%]`}>
              <span className="block h-full w-full -skew-x-[19deg] bg-white" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
