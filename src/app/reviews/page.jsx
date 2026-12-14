import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import KeyFacts from '@/components/KeyFacts'
import Testimonials from '@/components/Testimonials'
import Gallery from '@/components/Gallery'
import CTABand from '@/components/CTABand'
import { contact } from '@/data/siteContent'

export const metadata = {
  title: 'Reviews | Able Travels',
  description: 'What travellers say about trips planned by Able Travels in Nepal.',
}

export default function ReviewsPage() {
  return (
    <PageShell>
      <PageHero
        title="Words From"
        subtitle="Our Travellers"
        crumb="Reviews"
        text="Honest feedback from guests who have trekked, toured and stayed with us across Nepal."
        image="/images/img15.jpg"
      />
      <KeyFacts />
      <Testimonials />
      <Gallery />
      <CTABand
        title="Travelled with us? Share your story."
        text="Send your review and photos on WhatsApp or email and we will be glad to read it."
        button="Message on WhatsApp"
        href={contact.whatsapp}
      />
    </PageShell>
  )
}
