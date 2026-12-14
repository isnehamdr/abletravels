import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'

/** Shared frame for every inner page, so each page file only holds its own sections. */
export default function PageShell({ children }) {
  return (
    <main>
      <Navbar />
      <BackToTop />
      {children}
      <Footer />
    </main>
  )
}
