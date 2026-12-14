'use client'

import { useState } from 'react'

/** Accordion timeline. One step open at a time, smooth height animation, keyboard accessible. */
export default function Itinerary({ days }) {
  const [open, setOpen] = useState(0)

  return (
    <ol className="relative">
      {days.map((d, i) => {
        const isOpen = open === i
        return (
          <li key={d.title + i} className="relative pl-8 sm:pl-10">
            {/* timeline line + dot */}
            <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-0 w-px bg-gray-200 sm:left-[9px]" />
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[18px] h-[15px] w-[15px] rounded-full border-2 transition-colors duration-300 sm:h-[19px] sm:w-[19px] ${
                isOpen ? 'border-[#e58c0c] bg-[#e58c0c]' : 'border-[#04653b] bg-white'
              }`}
            />
            <h3>
              <button
                type="button"
                id={`it-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`it-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] focus-visible:ring-offset-2 sm:py-5"
              >
                <span>
                  <span className="block text-sm text-[#e58c0c] sm:text-base">{d.label}</span>
                  <span className="block text-xl leading-snug text-black sm:text-2xl">{d.title}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-300 transition-all duration-300 ${
                    isOpen ? 'rotate-45 border-[#04653b] bg-[#04653b] text-white' : 'text-gray-600'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`it-panel-${i}`}
              role="region"
              aria-labelledby={`it-btn-${i}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 font-serif text-sm leading-[1.8] text-gray-600 sm:text-base">{d.text}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
