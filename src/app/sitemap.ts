import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { portfolioProjects, serviceCatalog } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', '/card', '/contact', '/privacy', '/terms', '/refund-policy', '/cookie-policy', '/faq', '/support', '/services', '/packages', '/podcast', '/work', ...serviceCatalog.map(service => `/services/${service.slug}`), ...portfolioProjects.map(project => `/work/${project.slug}`)];
  return paths.map(path => ({ url: new URL(path, site.url).href, changeFrequency: 'monthly' as const, priority: path === '/' ? 1 : path === '/privacy' ? .2 : .7 }));
}
