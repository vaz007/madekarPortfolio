import { ImageResponse } from 'next/og';
import { copy } from '@/content/copy';

export const alt = copy.brand.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 96, background: '#10233A', color: '#F9F8F5' }}>
        <svg width="112" height="112" viewBox="0 0 44 44" fill="none" stroke="#F9F8F5" strokeWidth="3">
          <path d="M4 42V21A18 18 0 0 1 13 5.4A18 18 0 0 1 22 21A18 18 0 0 1 31 5.4A18 18 0 0 1 40 21V42" />
          <path d="M22 19V42" stroke="#A58B61" />
        </svg>
        <div style={{ fontSize: 88, marginTop: 40 }}>{copy.brand.name}</div>
        <div style={{ width: 520, height: 2, background: '#A58B61', margin: '28px 0' }} />
        <div style={{ fontSize: 34 }}>{copy.home.practice}</div>
      </div>
    ),
    size,
  );
}
