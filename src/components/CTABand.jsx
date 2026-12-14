import Link from 'next/link'
import Reveal from './Reveal'

export default function CTABand({
  title = 'Ready to plan your trip to Nepal?',
  text = 'Tell us your dates, interests and budget. We will build the journey around you.',
  button = 'Plan Your Trip',
  href = '/contact',
}) {
  return (
    <section className="marcellus-regular w-full bg-[#04653b] text-white">
      <Reveal className="mx-auto flex max-w-[1400px] flex-col items-start gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-12 xl:px-16">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.6rem,3.6vw,3rem)] leading-[1.1]">{title}</h2>
          <p className="mt-3 font-serif text-sm leading-[1.7] text-slate-200 sm:text-base">{text}</p>
        </div>
        <Link
          href={href}
          className="inline-block shrink-0 bg-[#e58c0c] px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#c97b0a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {button}
        </Link>
      </Reveal>
    </section>
  )
}
