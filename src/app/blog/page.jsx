import Image from 'next/image'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import CTABand from '@/components/CTABand'
import { posts } from '@/data/siteContent'

export const metadata = {
  title: 'Blog | Able Travels',
  description: 'Travel tips, seasonal advice and destination guides for Nepal from the Able Travels team.',
}

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        title="Stories & Tips"
        subtitle="From Nepal"
        crumb="Blog"
        text="Seasonal advice, trekking basics and destination guides written by people who travel these trails."
        image="/images/img2.jpg"
      />

      <section className="marcellus-regular w-full bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal stagger className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {posts.map((p) => (
              <article key={p.slug} className="group">
                <Link href={`/blog/${p.slug}/`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] focus-visible:ring-offset-4">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-gray-100 rounded-3xl">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className=" object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-5 text-sm text-[#e58c0c] sm:text-base">{p.date} <span className="mx-1 text-gray-300">|</span> {p.read}</p>
                  <h2 className="mt-2 text-2xl leading-snug text-black transition-colors group-hover:text-[#04653b] sm:text-[26px]">{p.title}</h2>
                  <p className="mt-2 font-serif text-sm leading-[1.7] text-gray-500 sm:text-base">{p.excerpt}</p>
                  <span className="mt-4 inline-block border-b border-black pb-0.5 text-base text-black">Read article</span>
                </Link>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <CTABand />
    </PageShell>
  )
}
