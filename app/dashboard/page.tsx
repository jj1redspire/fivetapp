import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import DashboardClient from './DashboardClient'

export default async function DashboardPage() {
  const cookieStore = await cookies()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  // Look for Supabase auth token in cookies
  const authToken =
    cookieStore.get('sb-access-token')?.value ||
    cookieStore.getAll().find(
      c => c.name.includes('auth-token') && c.name.includes('access')
    )?.value

  if (!authToken) {
    redirect('/login')
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: `Bearer ${authToken}` } },
  })

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/login')
  }

  // Get business record
  const { data: business } = await supabase
    .from('businesses')
    .select('*')
    .eq('email', user.email!)
    .single()

  if (!business) {
    redirect('/onboarding')
  }

  // Get scan stats for last 30 days
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  const { data: events } = await supabase
    .from('scan_events')
    .select('event_type, created_at')
    .eq('business_id', business.id)
    .gte('created_at', thirtyDaysAgo)
    .order('created_at', { ascending: false })

  const allScans = events?.filter(e => e.event_type === 'scan') ?? []
  const allClicks = events?.filter(e => e.event_type === 'click') ?? []
  const conversionRate =
    allScans.length > 0 ? Math.round((allClicks.length / allScans.length) * 100) : 0

  return (
    <DashboardClient
      business={business}
      scans={allScans.length}
      clicks={allClicks.length}
      conversionRate={conversionRate}
      recentEvents={events?.slice(0, 8) ?? []}
    />
  )
}
