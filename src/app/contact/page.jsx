import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import Enquiry from '@/components/Enquiry'
import FAQ from '@/components/FAQ'
import { contact } from '@/data/siteContent'

export const metadata = {
  title: 'Contact Us | Able Travels',
  description: 'Call, WhatsApp, email or visit Able Travels in Thamel, Kathmandu to plan your trip to Nepal.',
}

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        title="Let’s Plan"
        subtitle="Your Trip"
        crumb="Contact Us"
        text="Call, message or visit us. We usually reply within a few hours."
        image="/images/img12.jpg"
      />

      <section className="marcellus-regular w-full bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="border-t-2 border-[#04653b] pt-5">
              <h2 className="text-2xl text-black">Call us</h2>
              <ul className="mt-3 space-y-1 font-serif text-base text-gray-600">
                {contact.phones.map((p) => (
                  <li key={p.href}><a href={p.href} className="hover:text-[#e58c0c]">{p.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="border-t-2 border-[#04653b] pt-5">
              <h2 className="text-2xl text-black">WhatsApp</h2>
              <p className="mt-3 font-serif text-base text-gray-600">
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[#e58c0c]">Chat with us any time</a>
              </p>
            </div>
            <div className="border-t-2 border-[#04653b] pt-5">
              <h2 className="text-2xl text-black">Email</h2>
              <p className="mt-3 break-all font-serif text-base text-gray-600">
                <a href={`mailto:${contact.email}`} className="hover:text-[#e58c0c]">{contact.email}</a>
              </p>
            </div>
            <div className="border-t-2 border-[#04653b] pt-5">
              <h2 className="text-2xl text-black">Visit</h2>
              <p className="mt-3 font-serif text-base text-gray-600">{contact.address}</p>
            </div>
          </Reveal>

          <Reveal className="mt-12 h-[280px] w-full overflow-hidden bg-gray-100 sm:h-[360px] lg:h-[420px]">
            <iframe
              title="Able Travels office location"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </Reveal>
        </div>
      </section>

      <Enquiry />
      <FAQ />
    </PageShell>
  )
}
