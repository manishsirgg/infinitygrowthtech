import { ImageResponse } from 'next/og';
import { brandMarkDataUri } from '@/lib/brand-mark';

export const runtime = 'edge';
export const alt = 'Infinity Growth Tech logo';
export const size = { width: 1200, height: 1200 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: '#000000', alignItems: 'center', justifyContent: 'center' }}>
      <img alt={alt} src={brandMarkDataUri} width={840} height={840} style={{ width: 840, height: 840, objectFit: 'contain' }} />
    </div>,
    { ...size }
  );
}
