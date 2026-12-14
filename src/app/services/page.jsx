import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import Organizeyourtrip from '@/components/Organizeyourtrip'
import CTABand from '@/components/CTABand'
import { services } from '@/data/siteContent'

export const metadata = {
  title: 'Services | Able Travels',
  description: 'Air ticketing, tour packages, trekking, hotels, transport and business travel from Able Travels in Kathmandu.',
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        title="Everything You Need"
        subtitle="Under One Roof"
        crumb="Services"
        text="From the first flight booking to the last airport drop, one team looks after every part of your journey."
        image="/images/img13.jpg"
      />

      <section className="marcellus-regular w-full bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal stagger className="grid grid-cols-1 border-l border-t border-gray-200 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="group border-b border-r border-gray-200 p-6 transition-colors duration-300 hover:bg-[#04653b] hover:text-white sm:p-8">
                <span className="block h-1 w-12 bg-[#e58c0c]" />
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 font-serif text-sm leading-[1.7] text-gray-500 transition-colors duration-300 group-hover:text-slate-100 sm:text-base">{s.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Organizeyourtrip />
      <CTABand title="Need a service that isn’t listed?" text="Ask us. If it can be arranged in Nepal, we will find the right local partner." button="Talk to Us" />
    </PageShell>
  )
}
