export type EnterpriseProduct = {
  slug: string; name: string; category: string; tagline: string; summary: string;
  audience: string; modules: string[]; capabilities: string[]; benefits: string[];
  questions: { question: string; answer: string }[];
};

export const enterpriseProducts: EnterpriseProduct[] = [
  {
    slug: 'school-erp', name: 'School Management ERP', category: 'Education Technology',
    tagline: 'One connected platform for everyday school operations.',
    summary: 'Bring admissions, student information, attendance, fee collection, examinations and parent communication into a coordinated school management system. Designed for K–12 schools that want clearer administration and better access to operational information.',
    audience: 'Private and public schools, K–12 institutions, school groups and education operators seeking to organise academic and administrative workflows.',
    modules: ['Online enquiries and admissions workflow', 'Student and guardian information records', 'Biometric, RFID and QR-enabled attendance options', 'Fee schedules, digital collection and receipt workflows', 'Examination planning, marks entry and progress cards', 'Certificates and document management', 'Parent communication and alerts', 'Staff, timetable and academic administration', 'Management reports and dashboards'],
    capabilities: ['Admission-to-enrolment record management', 'Attendance monitoring and exception tracking', 'Fee dues, collections and receipt history', 'Examination records and configurable grading workflows', 'Parent-facing updates through supported communication channels', 'Role-based access for school teams'],
    benefits: ['Reduce scattered spreadsheets and repetitive data entry', 'Give administrators a more consolidated view of school activity', 'Make routine fee, attendance and examination information easier to retrieve'],
    questions: [
      { question: 'Can the system support our school’s existing academic structure?', answer: 'We review grades, sections, fee rules, examination patterns and user roles during discovery, then confirm the supported configuration in the project scope.' },
      { question: 'Can parents receive updates?', answer: 'Parent communication and alerts are available subject to the selected configuration and connected messaging providers.' },
      { question: 'Can existing student data be migrated?', answer: 'Migration can be assessed from your current spreadsheets or system exports. Data quality, volume and mapping requirements are reviewed before quoting.' }
    ]
  },
  {
    slug: 'college-erp', name: 'College & University ERP', category: 'Education Technology',
    tagline: 'Coordinate campus administration and academic workflows.',
    summary: 'A campus management platform for colleges and higher-education institutions, connecting admissions, departments, student records, examinations, faculty workflows and campus services.',
    audience: 'Degree colleges, universities, multi-department institutions and higher-education groups.',
    modules: ['Online applications and merit-list workflows', 'Student profiles and programme/semester records', 'Department, course and subject administration', 'CBCS and credit-based academic structures', 'Examination scheduling and evaluation', 'SGPA/CGPA and academic result records', 'Faculty workload and timetable workflows', 'Hostel and mess administration', 'Library catalogue and circulation workflows', 'Placement and student progression records'],
    capabilities: ['Multi-course and semester administration', 'Configurable academic and grading structures', 'Department-level reporting and oversight', 'Faculty and student record coordination', 'Campus service administration'],
    benefits: ['Connect academic and administrative information', 'Improve visibility across departments', 'Reduce manual coordination between campus teams'],
    questions: [
      { question: 'Can academic rules be configured for our institution?', answer: 'Academic structures and grading requirements are reviewed during discovery. The final supported configuration is confirmed before implementation.' },
      { question: 'Does it cover hostel and library operations?', answer: 'Hostel, mess and library workflows can be included where supported by the selected product configuration.' },
      { question: 'Can we migrate student and examination records?', answer: 'Migration is assessed against available exports, data quality and the agreed implementation scope.' }
    ]
  },
  {
    slug: 'gym-erp', name: 'Gym & Fitness Management ERP', category: 'Fitness Technology',
    tagline: 'Manage memberships, access, trainers and daily billing.',
    summary: 'A fitness-club management system to coordinate member onboarding, subscriptions, renewals, attendance, trainer assignments, workout plans and point-of-sale activity.',
    audience: 'Gyms, fitness studios, wellness clubs and multi-location fitness operators.',
    modules: ['Member registration and profile management', 'Membership plans, renewals and expiry tracking', 'QR-based member check-in options', 'Biometric or turnstile access integration options', 'Trainer assignment and scheduling', 'Workout and diet plan records', 'Member attendance and visit history', 'POS billing and payment records', 'Trainer commission workflows', 'Renewal reminders and member communication'],
    capabilities: ['Membership lifecycle tracking', 'Access-control integrations subject to compatible hardware', 'Trainer and member scheduling', 'Billing and renewal visibility', 'Operational reports for club managers'],
    benefits: ['Keep membership and renewal information organised', 'Reduce manual check-in and billing tasks', 'Give teams a clearer view of member engagement'],
    questions: [
      { question: 'Can it connect to biometric or turnstile devices?', answer: 'Device integration depends on the make, model, protocol and compatibility assessment of the installed hardware.' },
      { question: 'Can we manage multiple branches?', answer: 'Multi-branch requirements can be reviewed and included where supported by the selected deployment.' },
      { question: 'Can members use QR check-in?', answer: 'QR check-in is an available workflow subject to the configured app and access setup.' }
    ]
  },
  {
    slug: 'hrms-payroll', name: 'HRMS & Payroll Platform', category: 'Workforce Technology',
    tagline: 'Bring employee records, attendance and payroll workflows together.',
    summary: 'A workforce management platform for employee lifecycle records, attendance, leave, shifts, payroll processing and employee self-service, with India-focused payroll configuration.',
    audience: 'Growing businesses, multi-location employers, service organisations and enterprises managing distributed teams.',
    modules: ['Employee profiles and document records', 'Onboarding and exit workflows', 'GPS/geofenced mobile attendance options', 'Biometric attendance integration options', 'Leave requests and approval workflows', 'Shift and roster management', 'Salary structures and payroll processing', 'PF, ESI, professional tax and TDS configuration options', 'Payslip generation and employee self-service', 'WhatsApp payslip delivery where configured', 'HR dashboards and workforce reports'],
    capabilities: ['Attendance and exception tracking', 'Leave and shift approvals', 'Payroll calculations based on configured rules', 'Employee self-service access', 'Role-based permissions and reporting'],
    benefits: ['Reduce fragmented HR administration', 'Create a more consistent monthly payroll workflow', 'Improve employee and manager access to routine HR information'],
    questions: [
      { question: 'Does the platform support Indian payroll components?', answer: 'Payroll can be configured for applicable components such as PF, ESI, professional tax and TDS. Statutory applicability and calculations must be validated against your organisation’s circumstances and current regulations.' },
      { question: 'Can remote employee attendance be tracked?', answer: 'GPS and geofenced attendance options may be configured subject to device permissions, deployment settings and applicable workplace policies.' },
      { question: 'Can it connect with biometric devices?', answer: 'Compatibility is assessed against the existing device and its integration interface.' }
    ]
  },
  {
    slug: 'ecommerce-erp', name: 'E-Commerce & Marketplace ERP', category: 'Commerce Technology',
    tagline: 'Coordinate storefronts, inventory, orders and fulfilment.',
    summary: 'An integrated commerce operations platform for businesses building online stores or multi-vendor marketplaces, connecting catalogue, inventory, orders, payments and fulfilment workflows.',
    audience: 'Retailers, distributors, D2C brands, marketplace operators and businesses managing multiple product channels.',
    modules: ['Online storefront and product catalogue', 'Multi-vendor seller onboarding options', 'Product, category and variant management', 'Centralised inventory and stock updates', 'Order processing and status tracking', 'Payment gateway integration options', 'Shipping and logistics integration options', 'GST-oriented invoicing workflows', 'Customer accounts and order history', 'Mobile shopping application options', 'Sales and inventory reports'],
    capabilities: ['Product and seller catalogue administration', 'Inventory and order workflow coordination', 'Payment and logistics connections subject to provider support', 'Customer-facing storefront experience', 'Operational sales reporting'],
    benefits: ['Bring commerce operations into a more connected workflow', 'Improve visibility of stock and order status', 'Support growth from a single store to broader marketplace operations'],
    questions: [
      { question: 'Can the platform support multiple vendors?', answer: 'Multi-vendor workflows can be scoped, including seller onboarding and vendor-side operations, based on the required marketplace model.' },
      { question: 'Can payment and shipping providers be integrated?', answer: 'Integrations depend on provider APIs, account approvals, commercial terms and technical compatibility.' },
      { question: 'Are mobile apps included?', answer: 'Customer or operational mobile apps are subject to the selected product configuration and implementation scope.' }
    ]
  },
  {
    slug: 'hotel-erp', name: 'Hotel & Hospitality Management ERP', category: 'Hospitality Technology',
    tagline: 'Connect reservations, front desk, housekeeping and billing.',
    summary: 'A hospitality operations platform for managing room inventory, reservations, guest check-in and check-out, billing, housekeeping and selected food-service or event workflows.',
    audience: 'Hotels, resorts, boutique properties, serviced accommodation providers and hospitality groups.',
    modules: ['Room inventory and reservation calendar', 'Booking and guest profile management', 'Front-desk check-in and check-out', 'Room allocation and rate plans', 'Guest billing and payment records', 'Housekeeping status and task workflows', 'Restaurant POS billing options', 'Banquet and event booking workflows', 'Occupancy and revenue reports'],
    capabilities: ['Reservation and room-status visibility', 'Guest arrival and departure workflows', 'Housekeeping coordination', 'Connected billing workflows', 'Operational reporting for property teams'],
    benefits: ['Coordinate front-office and back-office activity', 'Reduce manual room-status updates', 'Improve visibility of reservations and guest accounts'],
    questions: [
      { question: 'Can it manage room reservations and front-desk activity?', answer: 'Room inventory, booking and front-desk workflows are core areas of the hospitality configuration.' },
      { question: 'Can restaurant POS and banquet bookings be included?', answer: 'These modules can be reviewed and included where supported by the selected configuration.' },
      { question: 'Can we connect online travel agencies?', answer: 'Channel-manager or OTA connections require a separate compatibility and provider review.' }
    ]
  },
  {
    slug: 'pathology-lab-erp', name: 'Pathology Lab Management ERP', category: 'Healthcare Technology',
    tagline: 'Organise patient registration, samples, testing and reports.',
    summary: 'A laboratory information management solution to coordinate patient and test records, sample identification, laboratory workflows, report preparation and delivery.',
    audience: 'Diagnostic laboratories, pathology centres, collection centres and multi-branch diagnostic networks.',
    modules: ['Patient and referring-doctor records', 'Test catalogue and rate configuration', 'Test booking and billing workflows', 'Barcode-based sample identification options', 'Sample collection and processing status', 'Laboratory result entry and validation', 'Analyzer interface options subject to compatibility', 'Digital report generation', 'Report sharing through supported channels', 'Branch and operational reporting'],
    capabilities: ['Patient and sample traceability workflows', 'Test and report lifecycle management', 'Laboratory instrument connectivity assessment', 'Digital report access and delivery', 'Role-based laboratory operations'],
    benefits: ['Improve traceability across sample workflows', 'Reduce fragmented patient and test records', 'Make report preparation and delivery more organised'],
    questions: [
      { question: 'Can laboratory analysers be connected?', answer: 'Analyzer connectivity depends on the instrument model, communication protocol and interface availability; compatibility must be assessed.' },
      { question: 'Does it support barcode sample tracking?', answer: 'Barcode-based sample identification and tracking workflows can be configured as part of the laboratory setup.' },
      { question: 'Can reports be shared digitally?', answer: 'Digital report generation and delivery options depend on the configured channels and applicable privacy controls.' }
    ]
  },
  {
    slug: 'radiology-ris-pacs', name: 'Radiology RIS & PACS Platform', category: 'Healthcare Technology',
    tagline: 'Coordinate imaging workflows, reporting and image access.',
    summary: 'A radiology information and image-management solution supporting imaging orders, modality worklists, DICOM-based image workflows, structured reporting and secure report delivery.',
    audience: 'Diagnostic imaging centres, radiology departments, hospitals and imaging networks.',
    modules: ['Radiology Information System (RIS) workflows', 'Imaging order and patient worklists', 'DICOM modality worklist integration options', 'PACS image storage and retrieval workflows', 'Browser-based image viewing options', 'Structured reporting templates', 'Speech dictation options', 'Radiologist review and report approval workflows', 'Report sharing and delivery options'],
    capabilities: ['Imaging workflow coordination', 'DICOM interoperability subject to modality compatibility', 'Image access and review workflows', 'Structured report preparation', 'Role-based access to imaging records'],
    benefits: ['Connect imaging orders and reporting activity', 'Improve access to relevant imaging information', 'Create more consistent reporting workflows'],
    questions: [
      { question: 'Does it support DICOM modalities?', answer: 'DICOM connectivity and modality worklists require a technical compatibility review of the installed imaging equipment and network.' },
      { question: 'Can radiologists view images in a browser?', answer: 'Web-based viewing is a supported product capability subject to the selected viewer, deployment and device requirements.' },
      { question: 'Are reporting templates configurable?', answer: 'Structured reporting templates can be reviewed and configured for the relevant modalities and clinical workflows.' }
    ]
  },
  {
    slug: 'microfinance-nidhi-erp', name: 'Microfinance & Nidhi Management ERP', category: 'Financial Services Technology',
    tagline: 'Manage lending, deposits, collections and branch operations.',
    summary: 'A financial operations platform for microfinance institutions, Nidhi companies and group-lending organisations, covering member accounts, loan cycles, deposits, collections, field agents and accounting workflows.',
    audience: 'Microfinance organisations, Nidhi companies, credit societies and group-lending operators. Regulatory suitability must be independently validated for each organisation.',
    modules: ['Member and account records', 'Individual and JLG/SHG group loan workflows', 'Loan products and configurable interest structures', 'Daily, weekly and monthly collection schedules', 'EMI and interest collection workflows', 'FD, RD and savings account records', 'Barcode and QR-assisted account lookup options', 'Agent and field collection mobile workflows', 'Bluetooth receipt printing options', 'Passbook, bond and certificate printing', 'SMS, WhatsApp and email notification options', 'Branch expenses and agent commission records', 'HR and payroll modules', 'General ledger and financial reports', 'User permissions and activity logs'],
    capabilities: ['Loan and deposit lifecycle records', 'Field collection and agent workflows', 'Flexible repayment schedules', 'Member statements and printable documents', 'Accounting and management reporting'],
    benefits: ['Bring lending and deposit records into one operational system', 'Improve visibility of field collections and account activity', 'Reduce manual reconciliation and document preparation'],
    questions: [
      { question: 'Can it handle JLG and individual loans?', answer: 'Both group-lending and individual-loan workflows are part of the available product scope; the exact lending model is configured during implementation.' },
      { question: 'Can field agents collect payments using a mobile app?', answer: 'Agent mobile workflows and receipt printing options are available subject to the selected deployment and device setup.' },
      { question: 'Does the software guarantee RBI or Nidhi compliance?', answer: 'No software alone guarantees regulatory compliance. Your organisation must obtain appropriate legal and compliance advice and validate product configuration against current applicable rules.' }
    ]
  }
];

export const findEnterpriseProduct = (slug: string) => enterpriseProducts.find(product => product.slug === slug);
