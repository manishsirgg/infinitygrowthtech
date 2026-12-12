/**
 * Editorially maintained public content. All portfolio examples here are
 * first-party ventures and client website projects, not unverified result claims.
 */
export type Service = {
  slug: string;
  category: 'Build' | 'Grow' | 'Automate';
  title: string;
  summary: string;
  audience: string;
  outcomes: string[];
  deliverables: string[];
  process: string[];
  faq: { question: string; answer: string }[];
};

export const serviceCatalog: Service[] = [
  {
  "slug": "ai-video-production",
  "category": "Grow",
  "title": "AI Video Production & Commercial Advertising",
  "summary": "Human Creativity. AI-Powered Production. Commercial Impact. Original scripted advertisements, virtual presenters, AI product videos and cinematic brand films for businesses.",
  "audience": "Businesses, agencies and personal brands seeking original promotional video assets for organic content or paid campaigns.",
  "outcomes": [
    "Distinctive brand storytelling",
    "Campaign-ready creative assets",
    "Defined production scope and transparent pricing"
  ],
  "deliverables": [
    "AI presenter videos from ₹2,999",
    "AI product promotional videos from ₹4,999",
    "Scripted commercial advertisements from ₹5,999",
    "Cinematic AI advertisements from ₹7,999; premium brand films from ₹19,999",
    "Concept, script, storyboard, scene generation and post-production as scoped"
  ],
  "process": [
    "Agree campaign objective, audience and approved brand assets",
    "Develop and approve concept, script and storyboard",
    "Generate scenes and edit with human creative direction",
    "Review, revise and deliver agreed output formats"
  ],
  "faq": [
    {
      "question": "Are cinematic AI advertisements included in social media packages?",
      "answer": "No. Standard reel editing and original commercial production are separate services."
    },
    {
      "question": "What is included in the starting price?",
      "answer": "The agreed standard production scope and one consolidated revision. Exceptional generation costs, licensed assets, physical shoots, extra formats and major concept changes are quoted separately. GST is extra."
    },
    {
      "question": "Can you create character-led advertisements?",
      "answer": "Yes, subject to agreed creative scope, suitable references and necessary likeness and asset permissions."
    }
  ]
},
  {
    slug: 'website-development', category: 'Build', title: 'Website & Landing Page Development',
    summary: 'Fast, responsive websites and focused landing pages built to explain your offer and make enquiries easier.',
    audience: 'Businesses launching a new digital presence or improving an existing website.',
    outcomes: ['Clearer product and service messaging', 'Improved mobile experience and navigation', 'A measurable route from visitor to enquiry'],
    deliverables: ['Discovery and page structure', 'Responsive interface design and development', 'Contact and enquiry flows', 'Foundational technical SEO and analytics setup'],
    process: ['Review objectives and existing website', 'Agree scope, content and visual direction', 'Build, test and review', 'Deploy with a handover checklist'],
    faq: [
      { question: 'Can you improve an existing website?', answer: 'Yes. We first review the current technology and determine whether targeted improvements or a rebuild is more sensible.' },
      { question: 'Is content writing included?', answer: 'Copywriting can be included in the agreed scope. We identify content responsibilities before development begins.' },
    ],
  },
  {
    slug: 'ecommerce-lms', category: 'Build', title: 'E-commerce & Learning Platforms',
    summary: 'Product, course and institution experiences designed around straightforward browsing and structured operations.',
    audience: 'Retailers, training organisations and education businesses that need more than a brochure website.',
    outcomes: ['Organised product or course discovery', 'Clearer purchase or enrolment journeys', 'Administrative workflows suited to the business'],
    deliverables: ['Requirements and data model', 'Responsive catalog and detail experiences', 'Relevant access and management workflows', 'Launch testing and administrator handover'],
    process: ['Map the buyer or learner journey', 'Specify required integrations', 'Develop and review in milestones', 'Test and deploy'],
    faq: [
      { question: 'Can existing data be migrated?', answer: 'Often yes, subject to the format, quality and access available from the existing platform.' },
      { question: 'Do you provide payment gateway integration?', answer: 'Payment integrations can be scoped where supported by your provider and compliance requirements.' },
    ],
  },
  {
    slug: 'custom-software', category: 'Build', title: 'Custom Software & SaaS',
    summary: 'Purpose-built web applications for workflows that standard templates cannot adequately support.',
    audience: 'Growing teams with a specific operational problem or product concept.',
    outcomes: ['A product tailored to agreed business requirements', 'A maintainable technical foundation', 'A clearer delivery and iteration roadmap'],
    deliverables: ['Discovery and technical specification', 'Database and application architecture', 'Feature development and testing', 'Deployment documentation and handover'],
    process: ['Validate the use case', 'Define a minimum viable scope', 'Build in reviewable milestones', 'Launch and plan improvements'],
    faq: [
      { question: 'Do we need to build everything at once?', answer: 'Usually not. We recommend starting with a focused minimum viable product and expanding after validation.' },
      { question: 'Who owns the code?', answer: 'Ownership and licensing terms are documented in the project agreement before work begins.' },
    ],
  },
  {
    slug: 'seo-content', category: 'Grow', title: 'SEO & Content Strategy',
    summary: 'Search-friendly information architecture and useful content that helps customers discover and understand your services.',
    audience: 'Businesses building sustained visibility for relevant searches.',
    outcomes: ['A more discoverable service structure', 'Improved content clarity', 'Better measurement of organic visits and enquiries'],
    deliverables: ['Search intent and website review', 'Content and internal linking plan', 'On-page and technical recommendations', 'Reporting framework'],
    process: ['Assess the current site', 'Prioritise achievable opportunities', 'Implement agreed improvements', 'Measure and iterate'],
    faq: [
      { question: 'Can you guarantee first-page rankings?', answer: 'No. Search rankings depend on factors outside any agency’s control. We focus on sound implementation and transparent reporting.' },
      { question: 'When will SEO results appear?', answer: 'Timelines vary by competition, website history and scope. We set realistic milestones rather than guaranteeing a date.' },
    ],
  },
  {
    slug: 'performance-marketing', category: 'Grow', title: 'Paid Advertising — Google, Meta, LinkedIn & YouTube',
    summary: 'Scoped advertising campaigns across agreed platforms with clear audiences, conversion actions and performance reporting.',
    audience: 'Businesses ready to test paid customer acquisition with a realistic budget.',
    outcomes: ['Campaign objectives linked to business goals', 'Better lead attribution and tracking', 'Evidence for future budget decisions'],
    deliverables: ['Campaign strategy and account review', 'Audience and creative recommendations', 'Tracking and landing-page alignment', 'Performance review'],
    process: ['Assess economics and readiness', 'Set up or refine tracking', 'Launch controlled tests', 'Review lead quality and optimise'],
    faq: [
      { question: 'Is ad spend included in your fee?', answer: 'Media spend is separately approved and paid to the relevant advertising platform unless explicitly agreed otherwise.' },
      { question: 'Do you guarantee a number of leads?', answer: 'No. We agree realistic campaign goals, monitor lead quality and explain performance without promising outcomes we cannot control.' },
    ],
  },
  {
    slug: 'ai-automation', category: 'Automate', title: 'AI & Business Process Automation',
    summary: 'Practical integrations, AI-assisted workflows and lead-handling systems built around genuine operational needs.',
    audience: 'Teams losing time to repetitive tasks, fragmented systems or inconsistent follow-up.',
    outcomes: ['Less manual re-entry where integration is feasible', 'Clearer ownership of incoming enquiries', 'More consistent internal processes'],
    deliverables: ['Workflow mapping and feasibility assessment', 'Integration and automation design', 'Implementation with safeguards', 'Testing, documentation and handover'],
    process: ['Identify repetitive work and failure points', 'Define privacy and approval requirements', 'Implement a limited pilot', 'Review reliability before expanding'],
    faq: [
      { question: 'Will AI make decisions automatically?', answer: 'We recommend human review for consequential actions and configure appropriate safeguards for each use case.' },
      { question: 'Can this connect with our CRM?', answer: 'Integration depends on your CRM’s available API, permissions and commercial plan.' },
    ],
  },
  {
  "slug": "ai-search-visibility",
  "category": "Grow",
  "title": "AI Search Visibility — AEO & GEO",
  "summary": "Answer engine optimization (AEO) and generative engine optimization (GEO) services help businesses improve discoverability across Google AI and ChatGPT search through content clarity, technical SEO and AI visibility monitoring.",
  "audience": "Businesses seeking visibility beyond conventional search results.",
  "outcomes": [
    "Understand sampled AI visibility and competitor presence",
    "Identify citation and content opportunities",
    "Develop an evidence-led optimisation roadmap"
  ],
  "deliverables": [
    "Monitoring of 100 brand-specific prompts on standard standalone plans",
    "Weekly or daily data refresh, billed monthly",
    "Visibility, share of voice, sentiment and citations",
    "Growth plans add AI-assisted content drafts and editorial opportunity research"
  ],
  "process": [
    "Understand your objectives, assets and current setup",
    "Agree a defined scope, access and commercial terms",
    "Implement the agreed work with review checkpoints",
    "Report progress or hand over the completed work"
  ],
  "faq": [
    {
      "question": "What is answer engine optimization (AEO)?",
      "answer": "AEO organizes useful, accurate information around real customer questions so answer systems can identify and interpret relevant passages."
    },
    {
      "question": "What is generative engine optimization (GEO)?",
      "answer": "GEO focuses on making a brand and its evidence easier to discover and reference in AI-generated responses. It builds on technical SEO, authoritative information and consistent business identity."
    },
    {
      "question": "Do AEO and GEO replace traditional SEO?",
      "answer": "No. Crawlable pages, clear content, reliable sources and a useful website remain essential. AI visibility monitoring complements conventional search measurement."
    },
    {
      "question": "Does weekly tracking mean weekly billing?",
      "answer": "No. Weekly and daily describe refresh frequency; fees are monthly per brand."
    },
    {
      "question": "Can you guarantee AI recommendations?",
      "answer": "No. AI answers vary. We monitor sampled results and recommend improvements. New subscriptions are subject to platform onboarding."
    }
  ]
},
  {
  "slug": "social-media-management",
  "category": "Grow",
  "title": "Social Media Management",
  "summary": "Platform-specific strategy, content and publishing for Instagram, Facebook, LinkedIn and YouTube.",
  "audience": "Businesses and personal brands seeking consistent, relevant social presence.",
  "outcomes": [
    "Clearer platform positioning",
    "Consistent content and publishing",
    "Measurement of reach, engagement and audience growth"
  ],
  "deliverables": [
    "Platform-specific content calendar",
    "Approved copy, creatives and videos within package scope",
    "Publishing and reporting where included",
    "Standalone and combined channel plans"
  ],
  "process": [
    "Understand your objectives, assets and current setup",
    "Agree a defined scope, access and commercial terms",
    "Implement the agreed work with review checkpoints",
    "Report progress or hand over the completed work"
  ],
  "faq": [
    {
      "question": "Is filming included?",
      "answer": "Only where the selected package explicitly includes filming. Other production services are separately scoped."
    },
    {
      "question": "Are advertising fees included?",
      "answer": "Paid advertising and media spend are separate unless explicitly included in a written scope."
    }
  ]
},
  {
  "slug": "content-media-production",
  "category": "Grow",
  "title": "Strategic Content & Media Production",
  "summary": "Human-led creative direction and AI-assisted production for short-form, long-form and commercial media.",
  "audience": "Brands that need professional content without necessarily outsourcing their social channels.",
  "outcomes": [
    "Consistent brand storytelling",
    "Content tailored to intended channels",
    "Reusable production assets"
  ],
  "deliverables": [
    "Reels, Shorts, YouTube and podcast editing",
    "Scripts, thumbnails and advertising creative",
    "AI-assisted promotional videos",
    "Photography, commercial production and monthly content partnerships"
  ],
  "process": [
    "Understand your objectives, assets and current setup",
    "Agree a defined scope, access and commercial terms",
    "Implement the agreed work with review checkpoints",
    "Report progress or hand over the completed work"
  ],
  "faq": [
    {
      "question": "Do you publish the content?",
      "answer": "Production packages supply agreed assets; account management and publishing are separate unless included."
    }
  ]
},
  {
  "slug": "customer-engagement",
  "category": "Grow",
  "title": "WhatsApp, Email & Customer Engagement",
  "summary": "Permission-based communication to support customer enquiries, retention and repeat business.",
  "audience": "Businesses with consented customer lists and client-owned communication accounts.",
  "outcomes": [
    "More consistent customer communication",
    "Clearer segmentation and campaign reporting",
    "Structured follow-up journeys"
  ],
  "deliverables": [
    "WhatsApp Business App or official API setup",
    "Approved WhatsApp and email campaigns",
    "Basic segmentation and reporting",
    "Optional nurture and automation workflows"
  ],
  "process": [
    "Understand your objectives, assets and current setup",
    "Agree a defined scope, access and commercial terms",
    "Implement the agreed work with review checkpoints",
    "Report progress or hand over the completed work"
  ],
  "faq": [
    {
      "question": "Are messaging fees included?",
      "answer": "No. Provider, messaging and sending charges are separate."
    },
    {
      "question": "Can you send to purchased lists?",
      "answer": "We require permission-based lists and respect opt-outs and platform rules."
    }
  ]
},
  {
  "slug": "marketplace-management",
  "category": "Grow",
  "title": "Marketplace Management & Seller Growth",
  "summary": "Amazon and Flipkart seller onboarding, catalogue improvements and scoped campaign management.",
  "audience": "Retailers and brands selling through Amazon or Flipkart.",
  "outcomes": [
    "Better organised listings",
    "Visibility into account health",
    "Structured promotion and advertising management"
  ],
  "deliverables": [
    "Seller onboarding and documentation assistance",
    "Product listing and catalogue optimisation",
    "Account health monitoring and reporting",
    "Sponsored campaign management where included"
  ],
  "process": [
    "Understand your objectives, assets and current setup",
    "Agree a defined scope, access and commercial terms",
    "Implement the agreed work with review checkpoints",
    "Report progress or hand over the completed work"
  ],
  "faq": [
    {
      "question": "Do you handle fulfilment and returns?",
      "answer": "The seller remains responsible for inventory, fulfilment, returns, product compliance and taxes."
    },
    {
      "question": "Are seller approvals guaranteed?",
      "answer": "No. Eligibility and approvals depend on marketplace policies."
    }
  ]
},
  {
  "slug": "branding-identity",
  "category": "Grow",
  "title": "Branding & Visual Identity",
  "summary": "Professional logo design, coordinated stationery and launch-ready visual identity systems.",
  "audience": "New and established businesses seeking a consistent visual identity.",
  "outcomes": [
    "Recognisable brand presentation",
    "Consistent digital and print touchpoints",
    "Clear handover of approved assets"
  ],
  "deliverables": [
    "Logo concepts and defined revisions",
    "Stationery and mockups where included",
    "Brand guidelines and social templates on the launch tier",
    "Editable source files and agreed ownership terms"
  ],
  "process": [
    "Understand your objectives, assets and current setup",
    "Agree a defined scope, access and commercial terms",
    "Implement the agreed work with review checkpoints",
    "Report progress or hand over the completed work"
  ],
  "faq": [
    {
      "question": "Is trademark registration included?",
      "answer": "No. Trademark clearance, registration, printing and paid assets are separately scoped."
    }
  ]
},
];

export type PortfolioProject = {
  slug: string; name: string; type: string; url: string;
  summary: string; scope: string[]; note: string;
  logo: string; logoBackground: 'dark' | 'light'; engagement: 'First-party venture' | 'Client website';
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'lexus-biomedics', name: 'Lexus Biomedics', type: 'Pharmaceutical corporate website',
    url: 'https://lexusbiomedics.com', logo: 'https://lexusbiomedics.com/brand/lb-symbol.png', logoBackground: 'light', engagement: 'Client website',
    summary: 'A responsive corporate website showcasing the pharmaceutical company, its product catalogue and business enquiry channels.',
    scope: ['Corporate website design and development', 'Product catalogue presentation', 'Contact and distributor enquiry access'],
    note: 'A client website development project. The portfolio describes the delivered website scope, not commercial or clinical performance outcomes.',
  },
  {
    slug: 'vidya-infinity', name: 'Vidya Infinity', type: 'Education platform',
    url: 'https://vidyainfinity.com', logo: 'https://vidyainfinity.com/brand/vidya-student-logo.png', logoBackground: 'light', engagement: 'First-party venture',
    summary: 'An education-oriented platform for exploring courses, institutions and learning opportunities.',
    scope: ['Multi-category course and institution listings', 'Content-driven discovery journeys', 'Responsive pages and administration-oriented architecture'],
    note: 'A first-party venture, shown as a demonstration of development and product experience rather than an external client engagement.',
  },
  {
    slug: 'brick-infinity', name: 'Brick Infinity', type: 'Real estate platform',
    url: 'https://brickinfinity.com', logo: 'https://brickinfinity.com/logo.png', logoBackground: 'light', engagement: 'First-party venture',
    summary: 'A digital property browsing and listing experience.',
    scope: ['Property detail experiences', 'Structured listing information', 'Responsive property discovery'],
    note: 'A first-party venture. No external client performance claim is made.',
  },
  {
    slug: 'evolevex', name: 'EvoLeveX', type: 'Publishing and audience platform',
    url: 'https://evolevex.com', logo: 'https://evolevex.com/brand/evolevex-logo.webp', logoBackground: 'dark', engagement: 'First-party venture',
    summary: 'A branded digital content and community ecosystem built around editorial and media experiences.',
    scope: ['Branded website experience', 'Editorial and media information architecture', 'Multi-section digital product foundation'],
    note: 'A first-party venture included to illustrate design and application capabilities.',
  },
];

export const findService = (slug: string) => serviceCatalog.find((service) => service.slug === slug);
export const findProject = (slug: string) => portfolioProjects.find((project) => project.slug === slug);
