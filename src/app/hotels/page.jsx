import Image from 'next/image'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import Accommodation from '@/components/Accommodation'
import CTABand from '@/components/CTABand'
import { hotelTypes } from '@/data/siteContent'

export const metadata = {
  title: 'Hotels & Stays | Able Travels',
  description: 'Homestays, boutique lodges and resorts across Nepal, chosen by Able Travels to suit your style and budget.',
}

export default function HotelsPage() {
  return (
    <PageShell>
      <PageHero
        title="Stay Where Nepal"
        subtitle="Feels Like Home"
        crumb="Hotels"
        text="From village homestays to lakeside resorts, we match every stop on your route with a place worth waking up in."
        image="/images/img5.jpg"
      />

      <section className="marcellus-regular w-full bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <SectionHeading title="Choose your kind of stay" text="Mix and match across one trip, for example a homestay in the hills followed by a resort by the lake." />
          <Reveal stagger className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-x-8">
            {hotelTypes.map((h) => (
              <article key={h.title} className="group">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100 sm:aspect-[4/3] md:aspect-[4/5]">
                  <Image src={h.image} alt={h.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 text-2xl text-black sm:text-[28px]">{h.title}</h3>
                <p className="mt-2 font-serif text-sm leading-[1.7] text-gray-500 sm:text-base">{h.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Accommodation />
      <CTABand title="Tell us how you like to stay" text="Share your budget and preferences and we will send hotel options for every stop." button="Request Hotel Options" />
    </PageShell>
  )
}
