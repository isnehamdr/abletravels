import { notFound } from 'next/navigation'
import DetailPage from '@/components/DetailPage'
import { packages } from '@/data/siteContent'
import { packageDetails } from '@/data/details'

export const dynamicParams = false

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = packages.find((x) => x.slug === slug)
  return p ? { title: `${p.title} | Able Travels`, description: `${p.title}: ${p.route}. ${p.highlights.join(', ')}.` } : {}
}

export default async function PackageDetailPage({ params }) {
  const { slug } = await params
  const item = packages.find((p) => p.slug === slug)
  const detail = packageDetails[slug]
  if (!item || !detail) notFound()
  const related = packages.filter((p) => p.slug !== slug).slice(0, 3)
  return <DetailPage item={item} detail={detail} kind="package" related={related} />
}
