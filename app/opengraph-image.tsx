import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Carlos Mansour — Full-Stack Developer, AI Automation & Video'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#191612',
          color: '#eae7e0',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, color: '#9c968c' }}>
          <div
            style={{
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 12,
              background: '#e8543c',
              color: '#191612',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            C
          </div>
          carlosmansour.com
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.02 }}>
            Carlos Mansour
          </div>
          <div style={{ marginTop: 22, fontSize: 34, color: '#c9c3b8', letterSpacing: '-0.01em' }}>
            Full-Stack Developer · AI Automation · AI Video
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#9c968c' }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: '#e8543c' }} />
          Building from Dubai · available worldwide
        </div>
      </div>
    ),
    size,
  )
}
