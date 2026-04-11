import Logo from './Logo'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      className="py-12"
      style={{ background: '#080808', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <Logo size="md" />
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="transition-colors" style={{ color: 'rgba(255,255,255,0.3)' }}>Privacy Policy</Link>
            <Link href="/terms"   className="transition-colors" style={{ color: 'rgba(255,255,255,0.3)' }}>Terms of Service</Link>
            <a href="mailto:hello@fivetapp.com" className="transition-colors" style={{ color: 'rgba(255,255,255,0.3)' }}>Contact</a>
          </div>
        </div>
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>© 2026 FiveTapp. A product of Ashward Group.</p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.12)' }}>FiveTapp is not affiliated with Google.</p>
        </div>
      </div>
    </footer>
  )
}
