import Image from 'next/image'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import FAQ from '@/components/FAQ'
import CTABand from '@/components/CTABand'
import { packages, included } from '@/data/siteContent'

export const metadata = {
  title: 'Packages | Able Travels',
  description: 'Ready-made and custom Nepal travel packages from Able Travels, with guides, hotels and transport included.',
}

const Check = () => (
  <svg viewBox="0 0 24 24" className="mt-1 h-4 w-4 shrink-0 text-[#04653b]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

export default function PackagesPage() {
  return (
    <PageShell>
      <PageHero
        title="Explore Popular"
        subtitle="Packages"
        crumb="Packages"
        text="Ready-made itineraries that cover the best of Nepal. Every one is a starting point we adjust to your dates and budget."
        image="/images/img4.jpg"
      />

      <section className="marcellus-regular w-full bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal stagger className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-8">
            {packages.map((p) => (
              <article key={p.title} className="group flex flex-col">
                <Link href={`/packages/${p.slug}/`} aria-label={`View ${p.title}`} className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-[#04653b] px-4 py-1.5 text-base text-white">{p.duration}</span>
                </Link>
                <h3 className="mt-5 text-2xl text-black sm:text-[28px]">{p.title}</h3>
                <p className="mt-1 text-base text-[#e58c0c]">{p.route}</p>
                <ul className="mt-4 space-y-2 font-serif text-sm text-gray-600 sm:text-base">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <Check />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/packages/${p.slug}/`} className="mt-5 inline-block self-start rounded-full bg-[#e58c0c] px-6 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] focus-visible:ring-offset-2">
                  View details
                </Link>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What's included */}
      <section className="marcellus-regular w-full bg-[#04653b] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-12 xl:px-16">
          <SectionHeading light title="What most packages include" text="Exact inclusions are listed on your quote, so there are no surprises." />
          <Reveal stagger as="ul" className="grid gap-x-8 gap-y-4 font-serif text-base text-slate-100 sm:grid-cols-2 sm:text-lg">
            {included.map((i) => (
              <li key={i} className="flex gap-3 border-b border-white/15 pb-3">
                <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-[#e58c0c]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                {i}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <FAQ />
      <CTABand />
    </PageShell>
  )
}
