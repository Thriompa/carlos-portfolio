import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

// CM monogram, serif, black on white, matching Carlos's supplied mark.
// If the exact custom letterforms are needed, drop the PNG at /public/icon.png
// and swap this route for a <link rel="icon">.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          color: '#141210',
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: '-0.06em',
          borderRadius: 6,
          fontFamily: 'Georgia, "Times New Roman", serif',
        }}
      >
        CM
      </div>
    ),
    size
  )
}
