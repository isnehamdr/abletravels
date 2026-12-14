import { notFound } from 'next/navigation'
import DetailPage from '@/components/DetailPage'
import { tours } from '@/data/siteContent'
import { tourDetails } from '@/data/details'

export const dynamicParams = false

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const t = tours.find((x) => x.slug === slug)
  return t ? { title: `${t.title} | Able Travels`, description: t.text } : {}
}

export default async function TourDetailPage({ params }) {
  const { slug } = await params
  const item = tours.find((t) => t.slug === slug)
  const detail = tourDetails[slug]
  if (!item || !detail) notFound()
  // Same category first, then fill with others
  const related = [...tours.filter((t) => t.slug !== slug && t.category === item.category), ...tours.filter((t) => t.slug !== slug && t.category !== item.category)].slice(0, 3)
  return <DetailPage item={item} detail={detail} kind="tour" related={related} />
}
