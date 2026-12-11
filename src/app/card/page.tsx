import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import CardClient from './card-client';

export const metadata: Metadata = pageMetadata('/card', "Digital Visiting Card", "Save Infinity Growth Tech contact details, connect on WhatsApp and share our digital business card.");

export default function Page() { return <CardClient />; }
