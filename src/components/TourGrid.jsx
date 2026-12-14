'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { tours, tourCategories } from '@/data/siteContent'

export default function TourGrid() {
  const [active, setActive] = useState('All')
  const list = active === 'All' ? tours : tours.filter((t) => t.category === active)

  return (
    <section className="marcellus-regular w-full bg-white">
      <div className="mx-auto max-w-[1400px] px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12 xl:px-16">
        {/* Filter tabs: scroll sideways on small phones */}
       <div
  role="group"
  aria-label="Filter tours"
  className="-mx-5 mb-8 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mb-12 sm:flex-wrap sm:overflow-visible sm:px-0"
>
          {tourCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={`shrink-0 rounded-full border px-5 py-2 text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] sm:text-lg ${
                active === c
                  ? 'border-[#04653b] bg-[#04653b] text-white'
                  : 'border-gray-300 text-gray-600 hover:border-[#e58c0c] hover:text-[#e58c0c]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {list.map((t) => (
            <li key={t.slug} className="group flex flex-col">
              <Link href={`/tours/${t.slug}/`} aria-label={`View ${t.title}`} className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100">
                <Image
                  src={t.image}
                  alt={t.title}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#e58c0c] px-4 py-1 text-sm text-white">{t.category}</span>
              </Link>
              <h3 className="mt-5 text-2xl text-black sm:text-[26px]">{t.title}</h3>
              <p className="mt-2 font-serif text-sm leading-[1.7] text-gray-500 sm:text-base">{t.text}</p>
              <p className="mt-3 text-base text-[#04653b]">
                {t.duration} <span className="mx-1 text-gray-300">|</span> {t.level}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href={`/tours/${t.slug}/`}
                  className="inline-block border-b border-black pb-0.5 text-base text-black transition-colors hover:border-[#e58c0c] hover:text-[#e58c0c]"
                >
                  View details
                </Link>
                <Link href="/contact" className="text-base text-gray-500 transition-colors hover:text-[#e58c0c]">
                  Enquire
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
