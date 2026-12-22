import { ImageResponse } from 'next/og';
export const alt = 'Hashan Sooriyage — Frontend and Full-Stack Engineer';
export const size = { width: 1200, height: 630 };
export default function Social() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        background: '#f4eee5',
        color: '#211e1b',
        padding: 90,
        justifyContent: 'center',
      }}
    >
      <div style={{ fontSize: 46, color: '#a43a16' }}>HS.</div>
      <div style={{ fontSize: 106, letterSpacing: -5 }}>Hashan Sooriyage</div>
      <div style={{ fontSize: 42 }}>
        Frontend Engineer / Full-Stack Engineer
      </div>
    </div>,
    size,
  );
}
