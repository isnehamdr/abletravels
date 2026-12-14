import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageShell from '@/components/PageShell'
import Reveal from '@/components/Reveal'
import CTABand from '@/components/CTABand'
import { posts } from '@/data/siteContent'

// Static export: only the slugs below exist
export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  return post ? { title: `${post.title} | Able Travels`, description: post.excerpt } : {}
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()
  const others = posts.filter((p) => p.slug !== slug)

  return (
    <PageShell>
      <article className="marcellus-regular w-full bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-4 sm:px-8 sm:pb-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-gray-500 sm:text-base">
            <Link href="/" className="hover:text-[#e58c0c]">Home</Link>
            <span className="mx-2 text-gray-300">/</span>
            <Link href="/blog/" className="hover:text-[#e58c0c]">Blog</Link>
          </nav>
          <p className="text-sm text-[#e58c0c] sm:text-base">{post.date} <span className="mx-1 text-gray-300">|</span> {post.read}</p>
          <h1 className="mt-3 text-[clamp(2rem,5.5vw,3.75rem)] leading-[1.08] text-black">{post.title}</h1>
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden bg-gray-100 rounded-3xl">
            <Image src={post.image} alt={post.title} fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover " />
          </div>
          <Reveal className="mt-8 space-y-5 font-serif text-base leading-[1.85] text-gray-600 sm:text-lg">
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </Reveal>
        </div>

        <div className="border-t border-gray-200">
          <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
            <h2 className="text-2xl text-black">Keep reading</h2>
            <ul className="mt-4 divide-y divide-gray-200">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/blog/${o.slug}/`} className="flex items-center justify-between gap-4 py-4 text-lg text-gray-700 transition-colors hover:text-[#04653b]">
                    {o.title}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
      <CTABand />
    </PageShell>
  )
}
