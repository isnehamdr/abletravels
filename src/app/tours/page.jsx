import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import TourGrid from '@/components/TourGrid'
import CTABand from '@/components/CTABand'

export const metadata = {
  title: 'Tours | Able Travels',
  description: 'Treks, cultural tours, wildlife safaris and lake escapes across Nepal with Able Travels.',
}

export default function ToursPage() {
  return (
    <PageShell>
      <PageHero
        title="Tours"
        subtitle="Across Nepal"
        text="Pick a destination, or let us combine several into one trip. Every tour can be shortened, extended or made private."
        image="/images/img3.jpg"
      />
      <TourGrid />
      <CTABand title="Can’t find the right tour?" text="We build custom itineraries for any season, budget and fitness level." button="Ask for a Custom Tour" />
    </PageShell>
  )
}
