import Link from 'next/link'

export default function Logo({ size = 'md' }: {
  size?: 'sm' | 'md' | 'lg'
}) {
  const markSize  = size === 'sm' ? 32 : size === 'lg' ? 48 : 38
  const markFont  = size === 'sm' ? 13 : size === 'lg' ? 19 : 15
  const wordSize  = size === 'sm' ? 16 : size === 'lg' ? 22 : 19
  const tracking  = '0.13em'

  return (
    <Link href="/" className="inline-flex items-center gap-3 no-underline select-none">
      {/* 5T Glow Stack monogram */}
      <div
        className="relative flex items-center justify-center rounded-xl flex-shrink-0"
        style={{
          width:  markSize,
          height: markSize,
          background: '#0a0a0a',
          border: '1.5px solid rgba(16,185,129,0.55)',
          boxShadow: [
            '0 0  6px rgba(16,185,129,0.5)',
            '0 0 14px rgba(16,185,129,0.3)',
            '0 0 28px rgba(16,185,129,0.15)',
            '0 0 48px rgba(16,185,129,0.07)',
            'inset 0 0 10px rgba(16,185,129,0.06)',
          ].join(', '),
        }}
      >
        {/* Outer halo rings (purely decorative) */}
        <div
          className="absolute rounded-xl pointer-events-none"
          style={{
            inset: -4,
            border: '1px solid rgba(16,185,129,0.18)',
            borderRadius: 'calc(0.75rem + 4px)',
          }}
        />
        <div
          className="absolute rounded-xl pointer-events-none"
          style={{
            inset: -8,
            border: '1px solid rgba(16,185,129,0.09)',
            borderRadius: 'calc(0.75rem + 8px)',
          }}
        />

        {/* 5T mark */}
        <span
          className="font-display font-black leading-none text-glow"
          style={{
            fontSize: markFont,
            color: '#10B981',
            letterSpacing: '0.04em',
          }}
        >
          5T
        </span>
      </div>

      {/* FIVETAPP wordmark */}
      <span
        className="font-display font-extrabold leading-none text-white"
        style={{
          fontSize: wordSize,
          letterSpacing: tracking,
        }}
      >
        FIVE<span style={{ color: '#10B981' }}>TAPP</span>
      </span>
    </Link>
  )
}
