import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

const faqs = [
  {
    question: 'What services does Infinity Growth Tech provide?',
    answer: 'Infinity Growth Tech brings technology and digital growth services together: website and app development, e-commerce, custom software, SEO, AEO, GEO, social media management, paid advertising, branding, content and video production, AI automation, WhatsApp CRM, business management systems, IVR and marketplace management.',
  },
  {
    question: 'Do you work with startups, small businesses and established companies?',
    answer: 'Yes. We work with startups, small and medium-sized businesses, professionals, educational institutions and established organisations. We shape the scope around your goals, audience, existing systems, timeline and budget.',
  },
  {
    question: 'Do you design and develop business websites, apps and e-commerce stores?',
    answer: 'Yes. We build responsive business websites, landing pages, e-commerce stores, web applications and tailored digital platforms. We discuss the required features, integrations, content, ownership and handover before a project begins.',
  },
  {
    question: 'Do you provide SEO, AEO and GEO services?',
    answer: 'Yes. Our search visibility services cover technical and on-page SEO, content optimisation, local SEO and optimisation for answer engines and generative AI search experiences. AEO helps make useful information easier for answer engines to interpret, while GEO focuses on discoverability in AI-generated responses. Search engines and AI platforms control their own results, so no agency can guarantee rankings, citations or recommendations.',
  },
  {
    question: 'Can you manage our social media and online advertising?',
    answer: 'Yes. We provide social media strategy and management, content planning and creation, platform management and paid campaigns across channels such as Instagram, Facebook, LinkedIn, YouTube and Google. Advertising budgets and platform charges are separate from management fees unless a proposal clearly states otherwise.',
  },
  {
    question: 'Do you offer WhatsApp CRM and AI-powered business automation?',
    answer: 'Yes. Depending on your requirements, solutions can include WhatsApp Business integrations, shared team inboxes, lead capture and assignment, automated follow-ups, chatbots, customer notifications and connected workflows. We recommend tools and integrations based on your business process.',
  },
  {
    question: 'What is included in your digital business management solutions?',
    answer: 'Our connected business solutions can bring together CRM and lead management, employee and task workflows, customer support management, business communication and IVR. The exact modules and integrations depend on the selected solution and agreed project scope.',
  },
  {
    question: 'Can you manage our Google Business Profile and customer reviews?',
    answer: 'Yes. We can help with Google Business Profile optimisation, profile updates and posts, review monitoring, customer feedback workflows and QR-based review requests. Review requests should invite honest feedback from all customers; no system can guarantee positive reviews or legitimately suppress genuine negative feedback.',
  },
  {
    question: 'Where is Infinity Growth Tech located, and do you work outside Indore?',
    answer: 'Infinity Growth Tech operates from Indore, Madhya Pradesh, and Noida, Uttar Pradesh. We work remotely with businesses across India and consider international projects with scope-based quotations. Please arrange office visits in advance.',
  },
  {
    question: 'How much do your services cost? Are GST and advertising included?',
    answer: 'Pricing depends on the service, scope, deliverables, integrations and ongoing support required. You can review our published packages or request a tailored quotation. Applicable GST, advertising spend and third-party subscription or platform charges are additional unless the proposal states otherwise.',
  },
  {
    question: 'How does a project start, and how long does it take?',
    answer: 'We begin by discussing your objectives, existing assets, requirements, budget and timeline. Before work starts, we agree on deliverables, access requirements, milestones and review points. Timelines depend on project complexity, feedback and third-party dependencies.',
  },
  {
    question: 'Who owns our accounts, data and project files?',
    answer: 'Client-owned domains, accounts, business data and advertising budgets remain under the client’s ownership. Deliverable rights, source-file handover, third-party licences and ongoing support arrangements are documented in the project agreement.',
  },
  {
    question: 'Do you provide ongoing support and maintenance?',
    answer: 'Yes. Ongoing website, CRM, automation and AI solution support can be provided under a defined maintenance or support scope. New features, major changes and third-party costs are quoted separately where applicable.',
  },
] as const;

export const metadata: Metadata = pageMetadata(
  '/faq',
  'Frequently Asked Questions | Infinity Growth Tech',
  'Answers about Infinity Growth Tech services, website and app development, SEO, AEO, GEO, social media, AI automation, WhatsApp CRM, pricing and project delivery.',
);

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <article className="container-shell py-10 md:py-20">
        <div className="max-w-4xl">
          <p className="eyebrow">Infinity Growth Tech · Customer information</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Frequently Asked Questions</h1>
          <p className="muted mt-4 max-w-3xl leading-7">
            Practical answers about our digital marketing, technology and AI solutions, how projects work, and what to expect when partnering with Infinity Growth Tech.
          </p>
          <p className="mt-3 text-xs text-[#a0b0b8]">Last updated: 18 December 2026</p>

          <nav aria-label="On this page" className="panel mt-6 p-4">
            <p className="font-semibold">On this page</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {faqs.map(({ question }, index) => (
                <a key={question} href={'#faq-' + index} className="text-sm text-[#4ade80] hover:underline">{question}</a>
              ))}
            </div>
          </nav>

          <div className="mt-7 space-y-3">
            {faqs.map(({ question, answer }, index) => (
              <details id={'faq-' + index} key={question} className="panel group scroll-mt-24 p-5 md:p-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-lg font-bold marker:hidden">
                  <span><span className="mr-3 text-sm font-semibold text-[#4ade80]">{String(index + 1).padStart(2, '0')}</span>{question}</span>
                  <span aria-hidden="true" className="shrink-0 text-2xl leading-none text-[#4ade80] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="muted mt-4 max-w-3xl border-t border-white/10 pt-4 leading-7">{answer}</p>
              </details>
            ))}
          </div>

          <div className="panel mt-9 p-6 md:p-8">
            <h2 className="text-xl font-bold">Have a question about your project?</h2>
            <p className="muted mt-2 max-w-2xl leading-7">Tell us what you want to build, improve or automate. We’ll help you identify a practical next step and the right scope.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="button-primary">Talk to our team</Link>
              <Link href="/services" className="button-outline">Explore our services</Link>
              <Link href="/packages" className="button-outline">View packages &amp; pricing</Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#a0b0b8]">
              <a href={'mailto:' + site.email} className="hover:text-[#4ade80]">{site.email}</a>
              <a href={'tel:' + site.tel} className="hover:text-[#4ade80]">{site.phone}</a>
            </div>
          </div>

          <nav aria-label="Related information" className="mt-7 flex flex-wrap gap-4 text-sm text-[#4ade80]">
            <Link href="/services">Services</Link>
            <Link href="/packages">Packages &amp; pricing</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refund-policy">Cancellations &amp; refunds</Link>
            <Link href="/cookie-policy">Cookies</Link>
          </nav>
        </div>
      </article>
    </>
  );
}
