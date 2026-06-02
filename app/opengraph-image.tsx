import { ImageResponse } from 'next/og'
import { SITE_METADATA } from '@/lib/site-metadata'

export const runtime = 'edge'
export const alt = SITE_METADATA.socialPreviewAlt
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#050505',
          color: '#f0f0f0',
          padding: 72,
          fontFamily: 'Arial, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 28,
            border: '1px solid rgba(220, 38, 38, 0.45)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 520,
            height: 520,
            borderRadius: 520,
            right: -180,
            top: 30,
            background: 'rgba(220, 38, 38, 0.18)',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              letterSpacing: 8,
              textTransform: 'uppercase',
              color: '#dc2626',
            }}
          >
            ExauLuc Studio
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                fontSize: 42,
                letterSpacing: 20,
                textTransform: 'uppercase',
                color: 'rgba(240, 240, 240, 0.72)',
              }}
            >
              The
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: 108,
                fontWeight: 800,
                letterSpacing: 0,
                lineHeight: 0.92,
                textTransform: 'uppercase',
              }}
            >
              Widowmaker
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            position: 'relative',
            fontSize: 24,
            color: 'rgba(240, 240, 240, 0.68)',
          }}
        >
          <div style={{ display: 'flex', maxWidth: 620, lineHeight: 1.35 }}>
            Social preview placeholder. Replace with final campaign key art when available.
          </div>
          <div
            style={{
              display: 'flex',
              color: '#dc2626',
              letterSpacing: 5,
              textTransform: 'uppercase',
              fontSize: 22,
            }}
          >
            April 10, 2027
          </div>
        </div>
      </div>
    ),
    size,
  )
}
