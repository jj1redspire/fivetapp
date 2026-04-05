import crypto from 'crypto'

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .substring(0, 40)
}

export function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip + (process.env.IP_HASH_SALT || 'fivetapp')).digest('hex').substring(0, 16)
}

export function extractGoogleReviewUrl(profileUrl: string): string {
  // Convert Google Business Profile URL to direct review URL
  // Handle formats: maps.google.com/maps/place/..., g.page/..., maps.app.goo.gl/...
  // The direct review link format: https://search.google.com/local/writereview?placeid=XXXXX
  // For now, append ?hl=en&authuser=0 style param or just return as-is
  // Most reliable: append #lrd=... but we need the place ID
  // Simpler approach: if it's a Google Maps URL, return it. Business owners paste the profile URL; we'll add the write review path.
  return profileUrl.replace(/\?.*$/, '') + '#lrd=0x0:0x0,1,,,'
}
