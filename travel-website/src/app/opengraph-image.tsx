import { ImageResponse } from 'next/og'

export const alt = 'Travel information, services, destinations, and guides'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        padding: '72px',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#102a43',
        background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 52%, #dcfce7 100%)',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, fontWeight: 600 }}>Travel information</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', fontSize: 68, fontWeight: 700 }}>
          Plan with clear information
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#486581' }}>
          Services · destinations · guides
        </div>
      </div>
    </div>,
    size,
  )
}
