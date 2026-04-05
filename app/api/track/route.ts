import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { businessId, eventType } = await request.json()

    if (!businessId || !['scan', 'click'].includes(eventType)) {
      return Response.json({ error: 'Invalid params' }, { status: 400 })
    }

    const { getServiceClient } = await import('@/lib/supabase')
    const { hashIp } = await import('@/lib/utils')

    const supabase = getServiceClient()

    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'
    const userAgent = request.headers.get('user-agent') || ''

    await supabase.from('scan_events').insert({
      business_id: businessId,
      event_type: eventType,
      user_agent: userAgent.substring(0, 200),
      ip_hash: hashIp(ip),
    })

    return Response.json({ ok: true })
  } catch (err) {
    console.error('Track error:', err)
    return Response.json({ error: 'Tracking failed' }, { status: 500 })
  }
}
