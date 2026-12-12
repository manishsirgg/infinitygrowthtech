export const industries = [
  {
    "slug": "healthcare",
    "name": "Healthcare & Wellness",
    "title": "Digital Marketing for Doctors, Clinics & Hospitals",
    "description": "Help patients find accurate service information and appropriate enquiry channels without making unsupported clinical claims.",
    "challenge": "Patients need clear information about services, locations and appointment procedures; teams need a manageable way to respond.",
    "solutions": [
      "Accessible service and practitioner pages",
      "Appointment enquiry workflows with minimal data collection",
      "Educational content reviewed by qualified clinical staff"
    ],
    "question": "Can you market medical services?",
    "answer": "We can support informational content and digital infrastructure, subject to applicable professional advertising rules and client compliance review. We do not promise patient volumes or clinical outcomes.",
    "services": [
      "website-development",
      "seo-content",
      "content-media-production",
      "ai-automation"
    ]
  },
  {
    "slug": "real-estate",
    "name": "Real Estate",
    "title": "Digital Marketing for Real Estate Businesses",
    "description": "Connect property discovery, accurate listing information and qualified buyer enquiries.",
    "challenge": "Property buyers need clear location, specifications, pricing context and availability before arranging visits.",
    "solutions": [
      "Searchable property listings and project landing pages",
      "Campaigns using approved property information and disclosures",
      "Lead routing and site-visit follow-up"
    ],
    "question": "Can you help generate property enquiries?",
    "answer": "We can design enquiry campaigns and lead workflows using approved project details. Lead volumes and sales are not guaranteed; regulatory disclosures must be supplied and reviewed by the client.",
    "services": [
      "website-development",
      "performance-marketing",
      "seo-content",
      "ai-automation"
    ]
  },
  {
    "slug": "education",
    "name": "Education & Training",
    "title": "Digital Marketing for Educational Institutions",
    "description": "Make courses, admissions requirements and learning options easier to discover.",
    "challenge": "Prospective students compare eligibility, fees, schedules and outcomes before contacting an institution.",
    "solutions": [
      "Course and admissions information architecture",
      "Search content answering applicant questions",
      "Enquiry routing and follow-up for admissions teams"
    ],
    "question": "Can you promote courses and admissions?",
    "answer": "Yes, using accurate course details and client-approved claims. We can support enquiry campaigns and learning platforms without guaranteeing enrolments or outcomes.",
    "services": [
      "ecommerce-lms",
      "seo-content",
      "performance-marketing",
      "customer-engagement"
    ]
  },
  {
    "slug": "hospitality",
    "name": "Food & Hospitality",
    "title": "Digital Marketing for Hotels & Restaurants",
    "description": "Support local discovery, menu and room information, and direct enquiries.",
    "challenge": "Guests compare menus, amenities, location and booking options, often on mobile devices.",
    "solutions": [
      "Mobile-friendly menus and room pages",
      "Accurate local profile information and seasonal content",
      "Direct booking enquiries and customer feedback workflows"
    ],
    "question": "Can you support direct bookings?",
    "answer": "We can connect agreed booking or enquiry systems and campaigns. Availability, rates and booking policies remain under the business's control.",
    "services": [
      "website-development",
      "seo-content",
      "social-media-management",
      "performance-marketing"
    ]
  },
  {
    "slug": "manufacturing",
    "name": "Manufacturing & Industrial",
    "title": "Digital Marketing for Manufacturers & Industrial Businesses",
    "description": "Present technical capabilities and product catalogues to relevant business buyers.",
    "challenge": "Procurement teams need specifications, capacity information and reliable contact channels rather than generic promotional copy.",
    "solutions": [
      "Structured product and capability catalogues",
      "Technical search content based on approved specifications",
      "Distributor and request-for-quotation enquiry routing"
    ],
    "question": "Can you build a B2B product catalogue?",
    "answer": "Yes. We can scope static or database-driven catalogues and enquiry features. Product specifications and certifications must be verified by the client.",
    "services": [
      "website-development",
      "custom-software",
      "seo-content",
      "ai-automation"
    ]
  },
  {
    "slug": "retail-ecommerce",
    "name": "Retail & E-commerce",
    "title": "Digital Marketing for Retail & E-commerce Businesses",
    "description": "Connect product discovery, shopping experiences and customer retention.",
    "challenge": "Shoppers need accurate product information, clear delivery terms and a dependable checkout experience.",
    "solutions": [
      "Product catalogue and checkout planning",
      "Search and marketplace listing optimisation",
      "Campaigns and consent-based customer retention workflows"
    ],
    "question": "Can you manage online stores and marketplaces?",
    "answer": "We can scope website development and marketplace support separately or together. Platform eligibility, stock, fulfilment and advertising budgets remain subject to agreement.",
    "services": [
      "ecommerce-lms",
      "marketplace-management",
      "performance-marketing",
      "customer-engagement"
    ]
  },
  {
    "slug": "professional-services",
    "name": "Professional Services",
    "title": "Digital Marketing for Professional Service Businesses",
    "description": "Communicate expertise clearly and turn relevant discovery into consultation enquiries.",
    "challenge": "Clients evaluate credentials, service scope and trust before choosing a professional provider.",
    "solutions": [
      "Service pages with verified credentials and clear scope",
      "Educational articles and expert-led content",
      "Consultation enquiry and follow-up workflows"
    ],
    "question": "Can you help build professional authority?",
    "answer": "We can develop educational content and a consistent digital presence using verified expertise. Profession-specific advertising restrictions and confidentiality requirements must be respected.",
    "services": [
      "website-development",
      "branding-identity",
      "seo-content",
      "content-media-production"
    ]
  }
] as const;
export const findIndustry = (slug: string) => industries.find(i => i.slug === slug);
