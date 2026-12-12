import type { PackageGroup } from '@/lib/packages';

export const podcastName = 'Infinity Business Podcast';
export const podcastTerms = 'Paid guest participation, subject to editorial suitability, availability and written scope. Applicable GST, paid advertising, travel and special-location costs are extra. Publication and collaborations are subject to platform policies and appropriate commercial disclosure. No guaranteed views, leads or sales. Launch pricing is proposed for the first five eligible paying guests and must be confirmed before booking.';

export const podcastPackages = [
  { title: 'Expert Spotlight', price: '₹5,999', standardPrice: '₹7,999', unit: 'episode', description: 'Introduce your expertise and business story.', features: ['15–20 minute hosted studio episode', 'Custom interview questions, recording and editing', '2 edited Reels and episode thumbnail', 'Publication on IGT YouTube and Instagram', '1 collaborative Reel with @manishsirgg, subject to suitability', 'Final edited files'], note: podcastTerms },
  { title: 'Authority Builder', price: '₹9,999', standardPrice: '₹12,999', unit: 'episode', description: 'Build a stronger professional content presence.', features: ['30–40 minute hosted studio episode', 'Custom interview questions, recording and editing', '5 edited Reels, thumbnail and 1 trailer', '2 quote creatives', 'Publication on IGT YouTube and Instagram', '2 collaborative Reels with @manishsirgg, subject to suitability', 'Performance report and final edited files'], note: podcastTerms },
  { title: 'Influence Accelerator', price: '₹16,999', standardPrice: '₹19,999', unit: 'episode', description: 'Develop a broader personal-brand content campaign.', features: ['45–60 minute hosted studio episode', 'Custom interview questions, recording and editing', '10 edited Reels, thumbnail and 1 trailer', '4 quote creatives and portraits', 'Publication on IGT YouTube and Instagram', '3 collaborative Reels with @manishsirgg, subject to suitability', 'Website and LinkedIn feature, subject to editorial suitability', 'Performance report and final edited files'], note: podcastTerms },
];

export const podcastGroup: PackageGroup = {
  id: 'podcast-guest', title: 'Infinity Business Podcast — Guest Participation',
  subtitle: 'Hosted interviews and content distribution for entrepreneurs, professionals and business leaders. Indicative launch rates plus applicable GST; enquire to confirm availability and final scope.',
  packages: podcastPackages,
};

export function podcastEnquiry(title?: string) {
  return '/contact?subject=Podcast%20Guest%20Enquiry' + (title ? '&package=' + encodeURIComponent(title) : '') + '&utm_source=website&utm_medium=internal&utm_campaign=infinity_business_podcast#enquiry';
}
