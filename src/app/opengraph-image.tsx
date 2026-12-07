import { ImageResponse } from 'next/og';

export const alt = 'Tamires Manhães — Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#211b16',
        color: '#e7ddc9',
        padding: '72px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '16px',
          fontSize: 40,
        }}
      >
        <span style={{ fontWeight: 700 }}>tamires</span>
        <span style={{ color: '#c79a5b', fontFamily: 'monospace' }}>.dev</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
          }}
        >
          Software Engineer
        </div>
        <div style={{ display: 'flex', fontSize: 34, color: '#a89a7c' }}>
          Full stack, frontend-first · TypeScript, React, Node &amp; AI
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            color: '#c79a5b',
            fontFamily: 'monospace',
          }}
        >
          consulting &amp; freelance → tamires.dev
        </div>
      </div>
    </div>,
    { ...size },
  );
}
