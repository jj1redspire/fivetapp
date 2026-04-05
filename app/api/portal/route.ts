import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization') || ''
    const token = authHeader.replace('Bearer ', '')

    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { global: { headers: token ? { Authorization: `Bearer ${token}` } : {} } }
    )

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })

    const { getServiceClient } = await import('@/lib/supabase')
    const serviceClient = getServiceClient()

    const { data: business } = await serviceClient
      .from('businesses')
      .select('stripe_customer_id')
      .eq('email', user.email!)
      .single()

    if (!business?.stripe_customer_id) {
      return Response.json({ error: 'No billing account found' }, { status: 404 })
    }

    const { getStripe } = await import('@/lib/stripe')
    const stripe = getStripe()

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fivetapp.com'
    const session = await stripe.billingPortal.sessions.create({
      customer: business.stripe_customer_id,
      return_url: `${baseUrl}/dashboard`,
    })

    return Response.json({ url: session.url })
  } catch (err) {
    console.error('Portal error:', err)
    return Response.json({ error: 'Portal failed' }, { status: 500 })
  }
}
