import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { googleProfileUrl } = await request.json()

    // Get current user via auth header
    const authHeader = request.headers.get('authorization') || ''
    const token = authHeader.replace('Bearer ', '')

    const { createClient } = await import('@supabase/supabase-js')
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: token ? { Authorization: `Bearer ${token}` } : {} },
    })

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })

    const { getServiceClient } = await import('@/lib/supabase')
    const serviceClient = getServiceClient()

    // Get business
    const { data: business } = await serviceClient
      .from('businesses')
      .select('id')
      .eq('email', user.email!)
      .single()

    if (!business) return Response.json({ error: 'Business not found' }, { status: 404 })

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fivetapp.com'
    const reviewPageUrl = `${baseUrl}/r/${business.id}`

    // Generate QR code
    const QRCode = await import('qrcode')
    const qrDataUrl = await QRCode.default.toDataURL(reviewPageUrl, {
      width: 400,
      margin: 2,
      color: { dark: '#111827', light: '#FFFFFF' },
      errorCorrectionLevel: 'H',
    })

    // Update business record
    await serviceClient
      .from('businesses')
      .update({
        google_review_url: googleProfileUrl,
        qr_code_url: qrDataUrl,
      })
      .eq('id', business.id)

    return Response.json({ qrDataUrl, reviewUrl: reviewPageUrl })
  } catch (err) {
    console.error('QR error:', err)
    return Response.json({ error: 'QR generation failed' }, { status: 500 })
  }
}
