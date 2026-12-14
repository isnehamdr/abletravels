import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Organizeyourtrip from '@/components/Organizeyourtrip'
import Packages from '@/components/Packages'
import WhyChooseUs from '@/components/WhyChooseUs'
import KeyFacts from '@/components/KeyFacts'
import Gallery from '@/components/Gallery'
import Accommodation from '@/components/Accommodation'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import Enquiry from '@/components/Enquiry'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'

export default function Home() {
  return (
    <main>
      <Navbar />
      <BackToTop/>
      <Hero />
      <Organizeyourtrip />
      <Packages />
      <WhyChooseUs />
      <KeyFacts />
      <Gallery />
      <Accommodation/>
      <Testimonials/>
      <FAQ/>
      <Enquiry/>
      <Footer/>
    </main>
  )
}