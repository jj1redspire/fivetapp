import Link from 'next/link'

export default function Logo({ variant = 'dark', size = 'md', showTagline = false }: {
  variant?: 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
}) {
  const textColor = variant === 'light' ? '#FFFFFF' : '#111827'
  const tagColor = variant === 'light' ? 'rgba(255,255,255,0.5)' : '#9CA3AF'
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 40 : 32
  const textClass = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-2xl'

  return (
    <Link href="/" className="inline-flex flex-col items-start gap-0.5 no-underline">
      <div className="flex items-center gap-2">
        {/* Star + tap ripple icon */}
        <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer ripple */}
          <circle cx="20" cy="20" r="18" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.25" />
          {/* Inner ripple */}
          <circle cx="20" cy="20" r="12" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.5" />
          {/* Star */}
          <path d="M20 8l2.94 6.26 6.56.96-4.75 4.63 1.12 6.55L20 23.27l-5.87 3.13 1.12-6.55L10.5 15.22l6.56-.96L20 8z"
            stroke="#10B981" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
          {/* Center dot */}
          <circle cx="20" cy="20" r="2.5" fill="#10B981" />
        </svg>
        {/* Wordmark */}
        <span className={`font-display font-bold leading-none ${textClass}`} style={{ color: textColor }}>
          Five<span style={{ color: '#10B981' }}>Tapp</span>
        </span>
      </div>
      {showTagline && (
        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] ml-10" style={{ color: tagColor }}>
          Reviews on Autopilot
        </span>
      )}
    </Link>
  )
}
