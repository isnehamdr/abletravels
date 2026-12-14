import Image from 'next/image'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import Itinerary from '@/components/Itinerary'
import CTABand from '@/components/CTABand'
import { contact } from '@/data/siteContent'

const Tick = ({ ok = true }) => (
  <svg viewBox="0 0 24 24" className={`mt-1 h-4 w-4 shrink-0 ${ok ? 'text-[#04653b]' : 'text-gray-400'}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ok ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
  </svg>
)

function Fact({ label, value }) {
  return (
    <div className="min-w-0 border-l-2 border-[#e58c0c] pl-4">
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="mt-1 text-lg leading-snug text-black sm:text-xl">{value}</dd>
    </div>
  )
}

/**
 * Shared layout for tour and package detail pages.
 * item = card data, detail = content from data/details.js, kind = 'tour' | 'package', related = other items.
 */
export default function DetailPage({ item, detail, kind, related }) {
  const isTour = kind === 'tour'
  const base = isTour ? '/tours' : '/packages'
  const parentLabel = isTour ? 'Tours' : 'Packages'
  const wa = `${contact.whatsapp}?text=${encodeURIComponent(`Hello! I'd like to know more about the ${item.title} ${isTour ? 'tour' : 'package'}.`)}`

  const facts = [
    { label: 'Duration', value: item.duration },
    isTour ? { label: 'Difficulty', value: item.level } : { label: 'Route', value: item.route },
    { label: 'Best time', value: detail.bestTime },
    { label: 'Group size', value: detail.groupSize },
  ]
  if (detail.extra) facts.push({ label: 'Altitude', value: detail.extra.replace(/^(Max altitude|Lake at about) /, '') })

  const highlights = detail.highlights || item.highlights || []

  return (
    <PageShell>
      <PageHero
        title={item.title}
        crumb={item.title}
        parent={{ label: parentLabel, href: base }}
        text={item.text || item.route}
        image={item.image}
      />

      {/* Quick facts */}
      <section className="marcellus-regular w-full bg-white">
        <div className="mx-auto max-w-[1400px] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-12 xl:px-16">
          <Reveal>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-3xl bg-[#f6f8f5] p-6 sm:grid-cols-3 sm:p-8 lg:grid-cols-5 lg:gap-x-8">
              {facts.map((f) => (
                <Fact key={f.label} {...f} />
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Main content + sticky enquiry card */}
      <section className="marcellus-regular w-full bg-white pb-16 sm:pb-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14 lg:px-12 xl:grid-cols-[minmax(0,1fr)_420px] xl:px-16">
          <div className="min-w-0 space-y-14 sm:space-y-20">
            <Reveal>
              <h2 className="text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] text-black">Overview</h2>
              <div className="mt-5 space-y-4 font-serif text-base leading-[1.85] text-gray-600 sm:text-lg">
                {detail.overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            {highlights.length > 0 && (
              <Reveal>
                <h2 className="text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] text-black">Highlights</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex gap-3 rounded-2xl border border-gray-200 p-4 font-serif text-base text-gray-700 transition-colors hover:border-[#04653b]">
                      <Tick />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            <Reveal>
              <h2 className="text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] text-black">{isTour ? 'Itinerary' : 'How it works'}</h2>
              <div className="mt-4">
                <Itinerary days={detail.itinerary} />
              </div>
            </Reveal>

            <Reveal className="grid gap-8 sm:grid-cols-2">
              <div className="rounded-3xl bg-[#f6f8f5] p-6 sm:p-8">
                <h2 className="text-2xl text-[#04653b]">Included</h2>
                <ul className="mt-4 space-y-3 font-serif text-base text-gray-700">
                  {detail.included.map((i) => (
                    <li key={i} className="flex gap-3"><Tick /><span>{i}</span></li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-gray-200 p-6 sm:p-8">
                <h2 className="text-2xl text-black">Not included</h2>
                <ul className="mt-4 space-y-3 font-serif text-base text-gray-600">
                  {detail.excluded.map((i) => (
                    <li key={i} className="flex gap-3"><Tick ok={false} /><span>{i}</span></li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Enquiry card: sticks beside the content on large screens, stacks below on small ones */}
          <aside className="lg:relative">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] sm:p-8 lg:sticky lg:top-28">
              <p className="text-base text-[#e58c0c]">{isTour ? 'Tour' : 'Package'}</p>
              <h2 className="mt-1 text-2xl leading-snug text-black sm:text-[28px]">{item.title}</h2>
              <p className="mt-4 text-3xl text-[#04653b]">Request a quote</p>
              <p className="mt-1 font-serif text-sm text-gray-500">Price depends on dates, group size and hotel choice.</p>

              <dl className="mt-6 space-y-3 border-t border-gray-200 pt-6 text-base">
                <div className="flex justify-between gap-4"><dt className="text-gray-500">Duration</dt><dd className="text-right text-black">{item.duration}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-gray-500">Best time</dt><dd className="text-right text-black">{detail.bestTime}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-gray-500">Group size</dt><dd className="text-right text-black">{detail.groupSize}</dd></div>
              </dl>

              <Link href="/contact" className="mt-7 block rounded-full bg-[#e58c0c] px-6 py-3.5 text-center text-lg font-semibold text-white shadow-[0_10px_24px_-10px_rgba(229,140,12,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c97b0a] active:translate-y-0">
                Send an enquiry
              </Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full border border-[#04653b] px-6 py-3.5 text-center text-lg text-[#04653b] transition-colors duration-300 hover:bg-[#04653b] hover:text-white">
                Chat on WhatsApp
              </a>
              <p className="mt-5 text-center font-serif text-sm text-gray-500">
                Or call <a href={contact.phones[0].href} className="text-[#04653b] hover:text-[#e58c0c]">{contact.phones[0].label}</a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="marcellus-regular w-full bg-[#f6f8f5] py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
            <Reveal className="mb-8 flex items-end justify-between gap-4 sm:mb-12">
              <h2 className="text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] text-black">You may also like</h2>
              <Link href={base} className="shrink-0 border-b border-black pb-0.5 text-base text-black transition-colors hover:border-[#e58c0c] hover:text-[#e58c0c]">
                View all {parentLabel.toLowerCase()}
              </Link>
            </Reveal>
            <Reveal stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {related.map((r) => (
                <Link key={r.slug} href={`${base}/${r.slug}/`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100">
                    <Image src={r.image} alt={r.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-4 text-2xl text-black transition-colors group-hover:text-[#04653b]">{r.title}</h3>
                  <p className="mt-1 text-base text-[#e58c0c]">{r.duration}</p>
                </Link>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <CTABand title={`Interested in ${item.title}?`} text="Tell us your dates and we will send a tailored itinerary and price." button="Plan This Trip" />
    </PageShell>
  )
}
