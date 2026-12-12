export const insights = [
  {
    "slug": "seo-aeo-geo-guide",
    "title": "SEO, AEO and GEO: What is the difference?",
    "category": "Search & AI visibility",
    "summary": "A practical guide to traditional search, answer engines and generative search visibility.",
    "sections": [
      {
        "heading": "Three complementary approaches",
        "body": "SEO makes useful pages discoverable through search engines. AEO structures information around questions people need answered. GEO focuses on making reliable information about a business discoverable and usable in generated responses. They overlap: accessible pages, clear language and trustworthy evidence support all three."
      },
      {
        "heading": "Start with the fundamentals",
        "body": "Make important pages accessible without login, give each a clear title and canonical URL, link related content and keep business details consistent. Publish direct answers to genuine customer questions, not lists of keywords."
      },
      {
        "heading": "Measure what matters",
        "body": "Use Search Console for impressions and clicks, analytics for visitor behaviour where consent permits, and repeated samples of relevant AI queries for citation visibility. AI responses vary; no single sample establishes a universal ranking."
      }
    ],
    "service": "ai-search-visibility"
  },
  {
    "slug": "website-lead-generation",
    "title": "How to plan a website that generates business enquiries",
    "category": "Web development",
    "summary": "Build a useful customer journey from service discovery to a genuine enquiry.",
    "sections": [
      {
        "heading": "Start with customer intent",
        "body": "Identify what customers need to know before contacting you: service scope, location, pricing approach, delivery and evidence of previous work. Create pages that answer those questions."
      },
      {
        "heading": "Make the next action clear",
        "body": "Use accessible contact forms, telephone links and appropriate messaging channels. Keep forms short and request only information needed to respond. Test mobile layouts and successful submissions."
      },
      {
        "heading": "Evaluate enquiries, not just visits",
        "body": "Review which pages attract relevant prospects and whether enquiries match your business. Use agreed conversion tracking and CRM feedback to improve the customer journey rather than treating every click as a sale."
      }
    ],
    "service": "website-development"
  },
  {
    "slug": "business-automation-start",
    "title": "Where should a small business start with AI and automation?",
    "category": "AI & automation",
    "summary": "Identify repetitive workflows before investing in complex AI tools.",
    "sections": [
      {
        "heading": "Map a real workflow",
        "body": "List how enquiries arrive, who responds, what information is copied between systems and where follow-ups are missed. Prioritise a frequent, measurable problem with a clear owner."
      },
      {
        "heading": "Choose the simplest reliable solution",
        "body": "A structured form, CRM reminder or rules-based integration may solve the problem without an AI model. Use AI where interpreting language or summarising information adds demonstrable value."
      },
      {
        "heading": "Keep people and data protected",
        "body": "Limit access to necessary information, review generated outputs and provide a human escalation route. Test failures and measure time saved before expanding automation."
      }
    ],
    "service": "ai-automation"
  }
];
export const findInsight = (slug: string) => insights.find(a => a.slug === slug);
