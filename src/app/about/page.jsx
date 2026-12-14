import Image from 'next/image'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import KeyFacts from '@/components/KeyFacts'
import WhyChooseUs from '@/components/WhyChooseUs'
import Testimonials from '@/components/Testimonials'
import CTABand from '@/components/CTABand'
import { values } from '@/data/siteContent'

export const metadata = {
  title: 'About Us | Able Travels',
  description: 'Able Travels Pvt. Ltd. is a Kathmandu-based travel agency creating tours, treks and stays across Nepal.',
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        title="About"
        subtitle="Able Travels"
        crumb="About Us"
        text="A Kathmandu-based travel agency helping visitors see Nepal’s mountains, lakes, forests and living culture with confidence."
        image="/images/hero.jpg"
      />

      {/* Story */}
      <section className="marcellus-regular w-full bg-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-16 sm:px-8 sm:pb-24 lg:grid-cols-2 lg:gap-16 lg:px-12 xl:px-16">
          <Reveal>
            <h2 className="text-[clamp(1.75rem,4.4vw,3.5rem)] leading-[1.1] text-black">Travel with people who know the way</h2>
            <div className="mt-5 space-y-4 font-serif text-sm leading-[1.8] text-gray-500 sm:text-base">
              <p>
                Able Travels Pvt. Ltd. invites you to a place where you can dive, snorkel, relax, experience traditional
                culture, and see the beauty of nature both above and underwater.
              </p>
              <p>
                From a sunrise boat ride on Phewa Lake to the trail to Everest Base Camp, we plan every step with local
                guides, trusted hotels and reliable transport, so you can focus on the journey.
              </p>
              <p>
                Our office in Thamel, Kathmandu is open to walk-ins, calls and WhatsApp messages, and one person stays
                with your trip from the first enquiry until you fly home.
              </p>
            </div>
          </Reveal>
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[5/4]">
            <Image src="/images/img11.jpg" alt="Phewa Lake, Pokhara" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <KeyFacts />

      {/* Values */}
      <section className="marcellus-regular w-full bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <SectionHeading title="What we stand for" text="The principles behind every itinerary we build." />
          <Reveal stagger className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-[#04653b] pt-5">
                <h3 className="text-2xl text-black">{v.title}</h3>
                <p className="mt-3 font-serif text-sm leading-[1.7] text-gray-500 sm:text-base">{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <CTABand />
    </PageShell>
  )
}
