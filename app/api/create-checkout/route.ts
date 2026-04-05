import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { userId, email, businessName } = await request.json()

    const { getStripe } = await import('@/lib/stripe')
    const { getServiceClient } = await import('@/lib/supabase')
    const { generateSlug } = await import('@/lib/utils')

    const stripe = getStripe()
    const supabase = getServiceClient()

    // Generate unique slug
    let slug = generateSlug(businessName)
    const { data: existing } = await supabase
      .from('businesses')
      .select('slug')
      .eq('slug', slug)
      .single()
    if (existing) slug = `${slug}-${Math.random().toString(36).slice(2, 6)}`

    // Create business record
    const { data: business, error: bizError } = await supabase
      .from('businesses')
      .insert({
        name: businessName,
        slug,
        email,
      })
      .select()
      .single()

    if (bizError) throw bizError

    // Create Stripe customer
    const customer = await stripe.customers.create({
      email,
      name: businessName,
      metadata: { businessId: business.id, userId },
    })

    // Update business with stripe customer id
    await supabase
      .from('businesses')
      .update({ stripe_customer_id: customer.id })
      .eq('id', business.id)

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fivetapp.com'

    // Create checkout session with 14-day trial
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID!,
          quantity: 1,
        },
      ],
      subscription_data: {
        trial_period_days: 14,
        metadata: { businessId: business.id },
      },
      success_url: `${baseUrl}/dashboard?welcome=true`,
      cancel_url: `${baseUrl}/signup`,
      metadata: { businessId: business.id },
    })

    return Response.json({ url: session.url })
  } catch (err) {
    console.error('Checkout error:', err)
    return Response.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
