import type { Metadata } from 'next';
import { site, socialLinks, offices } from '@/lib/site';
import { serviceCatalog } from '@/lib/content';

export const absoluteUrl = (path: string) => new URL(path, site.url).href;
export const organizationId = absoluteUrl('/#organization');
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = title + ' | ' + site.name;
  const image = { url: absoluteUrl('/opengraph-image'), width: 1200, height: 630, alt: site.name + ' logo' };
  return { title, description, alternates: { canonical: url }, openGraph: { type: 'website', siteName: site.name, title: socialTitle, description, url, images: [image] }, twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] } };
}
export const organizationGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': organizationId, name: site.name, url: site.url, logo: absoluteUrl('/brand-mark.svg'), description: site.description, email: site.email, telephone: site.tel, sameAs: [...socialLinks.map(s => s.href), 'https://share.google/nwrkltx8eUiZ3TXLf'], contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: site.tel, email: site.email }, location: offices.map(o => ({ '@type': 'Place', '@id': absoluteUrl('/locations/' + o.city.toLowerCase() + '#office'), name: o.label, url: absoluteUrl('/locations/' + o.city.toLowerCase()), address: { '@type': 'PostalAddress', streetAddress: o.address, addressLocality: o.city, addressRegion: o.city === 'Indore' ? 'Madhya Pradesh' : 'Uttar Pradesh', postalCode: o.city === 'Indore' ? '452010' : '201301', addressCountry: 'IN' } })), hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Digital growth services', itemListElement: serviceCatalog.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: absoluteUrl('/services/' + s.slug), description: s.summary } })) } },
    { '@type': 'WebSite', '@id': absoluteUrl('/#website'), url: site.url, name: site.name, publisher: { '@id': organizationId }, inLanguage: 'en' }
  ]
};
export function breadcrumbs(items: { name: string; path: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absoluteUrl(item.path) })) };
}
