import type { MetadataRoute } from 'next';
import { publicInsights } from '@/lib/insights-cms';
export const dynamic='force-dynamic';
import { industries } from '@/lib/industries';
import { locations } from '@/lib/locations';
import { site } from '@/lib/site';
import { portfolioProjects, serviceCatalog } from '@/lib/content';
import { enterpriseProducts } from '@/lib/enterprise-products';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Keep non-CMS URLs discoverable during a database outage; never expose drafts.
  const insights=await publicInsights().catch(()=>[]);
  const paths = ['/', '/about', '/card', '/contact', '/onboarding', '/privacy', '/terms', '/refund-policy', '/cookie-policy', '/faq', '/support', '/services', '/enterprise-software', '/packages', ...enterpriseProducts.map(product => '/enterprise-software/' + product.slug), '/podcast', '/work', '/industries', '/insights', ...insights.map(a=>'/insights/'+a.slug), ...industries.map(i=>'/industries/'+i.slug), ...locations.map(location => '/locations/' + location.slug), ...serviceCatalog.map(service => `/services/${service.slug}`), ...portfolioProjects.map(project => `/work/${project.slug}`)];
  return paths.map(path => ({ url: new URL(path, site.url).href, changeFrequency: 'monthly' as const, priority: path === '/' ? 1 : path === '/privacy' ? .2 : .7 }));
}
