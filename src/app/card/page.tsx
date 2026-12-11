import type { Metadata } from 'next';
import { site } from '@/lib/site';
import CardClient from './card-client';

export const metadata: Metadata = {
  title: 'Digital Visiting Card',
  description: 'Connect with Infinity Growth Tech. Save our contact details and explore our digital growth services.',
  alternates: { canonical: site.url + '/card' },
  openGraph: { title: 'Infinity Growth Tech | Digital Visiting Card', description: site.tagline, url: site.url + '/card', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Infinity Growth Tech logo' }] },
};

export default function Page() { return <CardClient />; }
