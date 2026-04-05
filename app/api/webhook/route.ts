import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  try {
    const { getStripe } = await import('@/lib/stripe')
    const { getServiceClient } = await import('@/lib/supabase')

    const stripe = getStripe()
    const supabase = getServiceClient()

    const event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as {
          metadata?: Record<string, string>
          subscription?: string | null
          customer?: string | null
        }
        const businessId = session.metadata?.businessId
        if (!businessId) break
        await supabase
          .from('businesses')
          .update({
            stripe_subscription_id: session.subscription,
            stripe_customer_id: session.customer,
            subscription_status: 'trialing',
          })
          .eq('id', businessId)
        break
      }
      case 'customer.subscription.updated':
      case 'customer.subscription.created': {
        const sub = event.data.object as {
          status: string
          metadata?: Record<string, string>
        }
        const businessId = sub.metadata?.businessId
        if (!businessId) break
        await supabase
          .from('businesses')
          .update({ subscription_status: sub.status })
          .eq('id', businessId)
        break
      }
      case 'customer.subscription.deleted': {
        const sub = event.data.object as {
          metadata?: Record<string, string>
        }
        const businessId = sub.metadata?.businessId
        if (!businessId) break
        await supabase
          .from('businesses')
          .update({ subscription_status: 'canceled' })
          .eq('id', businessId)
        break
      }
      case 'invoice.payment_failed': {
        const invoice = event.data.object as { customer?: string | null }
        if (!invoice.customer) break
        await supabase
          .from('businesses')
          .update({ subscription_status: 'past_due' })
          .eq('stripe_customer_id', invoice.customer as string)
        break
      }
    }

    return Response.json({ received: true })
  } catch (err) {
    console.error('Webhook error:', err)
    return Response.json({ error: 'Webhook processing failed' }, { status: 400 })
  }
}

export const runtime = 'nodejs'
