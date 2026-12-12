import { offices } from '@/lib/site';

export const locations = [
  {
    slug: 'indore', city: 'Indore', region: 'Madhya Pradesh', postalCode: '452010',
    title: 'Digital Marketing & Website Development in Indore',
    description: 'Infinity Growth Tech helps Indore businesses with website development, digital marketing, local SEO, AEO, GEO and AI automation. Arrange a consultation in Mahalaxmi Nagar.',
    intro: 'For Indore businesses, a useful digital presence starts with making it easy for customers to discover your services, understand your offering and contact you. We combine website development, search visibility, content and automation around those goals.',
    sectors: [
      { title: 'Healthcare and professional practices', body: 'Create clear service pages, appointment enquiry pathways and accurate local business information. Regulated claims and patient information require appropriate client review.' },
      { title: 'Retail and local service businesses', body: 'Connect product or service information with Google Maps discovery, WhatsApp enquiries and a mobile-friendly website.' },
      { title: 'Education and training providers', body: 'Organise course information, admission enquiries and useful answers to prospective students’ questions.' },
    ],
    questions: [
      ['Can I arrange an in-person consultation in Indore?', 'Contact our team before visiting the Mahalaxmi Nagar office. We will confirm availability and agree an appointment or remote consultation.'],
      ['Can you help my Indore business appear on Google Maps?', 'We can assist eligible businesses with profile information, categories, service listings and consistent website information. Google determines visibility and verification.'],
      ['Do you provide website development and marketing together?', 'Yes. We can combine website development, search optimisation, content and lead-management workflows in an agreed scope, or provide individual services.'],
    ],
  },
  {
    slug: 'noida', city: 'Noida', region: 'Uttar Pradesh', postalCode: '201301',
    title: 'Digital Marketing, Web Development & AI Solutions in Noida',
    description: 'Explore Infinity Growth Tech services for Noida and Delhi NCR businesses: corporate websites, B2B marketing, SEO, AEO, GEO and CRM automation. Contact us for a consultation.',
    intro: 'For businesses in Noida and the wider Delhi NCR market, digital projects often need to connect a professional online presence with a structured sales process. We help plan corporate websites, content, campaigns and technology workflows around clearly defined business requirements.',
    sectors: [
      { title: 'B2B and professional services', body: 'Build service and capability pages, publish useful industry content and route qualified enquiries to the appropriate team.' },
      { title: 'Technology and emerging businesses', body: 'Plan product landing pages, web applications, SaaS interfaces and integrations according to the required functionality.' },
      { title: 'Corporate and multi-location operations', body: 'Develop consistent brand information, location-aware content and CRM workflows with agreed reporting and ownership.' },
    ],
    questions: [
      ['Can I meet the team in Noida?', 'Contact us to arrange a consultation before visiting our Sector 3 address. Availability and the meeting format are confirmed in advance.'],
      ['Can you support businesses elsewhere in Delhi NCR?', 'Yes. We can discuss projects remotely with businesses across Delhi NCR and India. In-person work and travel requirements are agreed separately.'],
      ['Do you develop custom software and CRM integrations?', 'Yes. We assess requirements, existing systems, data access and integration needs before recommending a scope and quotation.'],
    ],
  },
] as const;

export const findLocation = (slug: string) => locations.find(location => location.slug === slug);
export const locationOffice = (city: string) => offices.find(office => office.city === city)!;
