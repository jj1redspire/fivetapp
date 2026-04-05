import Logo from './Logo'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] border-t border-white/5 py-12">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <Logo variant="light" showTagline />
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms of Service</Link>
            <a href="mailto:hello@fivetapp.com" className="hover:text-white/70 transition-colors">Contact</a>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">© 2026 FiveTapp. A product of Ashward Group.</p>
          <p className="text-xs text-white/20">FiveTapp is not affiliated with Google.</p>
        </div>
      </div>
    </footer>
  )
}
