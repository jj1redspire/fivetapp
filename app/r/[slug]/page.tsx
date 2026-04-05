import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import ReviewPageClient from './ReviewPageClient'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
  const { data } = await supabase
    .from('businesses')
    .select('name')
    .eq('id', slug)
    .single()

  return {
    title: data ? `Leave a Review for ${data.name}` : 'Leave a Review',
    description: 'Share your experience and help others find great local businesses.',
  }
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )

  const { data: business } = await supabase
    .from('businesses')
    .select('id, name, google_review_url, subscription_status')
    .eq('id', slug)
    .single()

  if (!business) notFound()
  if (!['active', 'trialing'].includes(business.subscription_status)) notFound()

  return <ReviewPageClient business={business} />
}
