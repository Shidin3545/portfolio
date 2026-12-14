export const profile = {
  name: 'Shidin Shyju',
  roles: ['Odoo Developer', 'Python Backend Engineer', 'AI & ERP Specialist'],
  location: 'Kerala, India',
  intro:
    'I build ERP systems, Python backends, and AI tools that help people make sense of data and automate everyday work.',
  degree: 'Bachelor of Science in Computer Science',
  year: '2023',
  degreeDates: '2019 – April 2023',
  coursework:
    'Data structures, database management, software engineering, object-oriented programming and web technologies.',
  priorEducation: 'Bio Science, GHSS Kotiila',
  summary:
    'Odoo developer and Python backend engineer delivering ERP modules, manufacturing workflows, integrations and reports for clients in the UAE and India. Earlier work in business analytics and training in machine learning inform projects that connect data to operational decisions, including camera-based parking and billing.',
  languages: [
    'Malayalam (native)',
    'English (professional)',
    'Hindi (fluent)',
    'Tamil (fluent)',
  ],
  professionalSkills: [
    'Client communication',
    'Project management',
    'Problem solving',
    'Critical thinking',
    'Analytical decision-making',
    'Attention to detail',
    'Leadership',
    'Adaptability and flexibility',
  ],
  trainingNotes: [
    'Used Python, Pandas and NumPy to organize, clean and validate datasets. Explored patterns through visualization before building and evaluating predictive models.',
    'Studied machine learning and artificial intelligence through practical prediction problems. Computer vision work included image preparation, object detection and optical character recognition (OCR).',
    'Applied plate recognition to an Odoo parking workflow that connects a camera image to a vehicle record, a parking stay and an invoice.',
  ],
  additionalTraining:
    'Related generative AI training covered large language models, prompt engineering, LLM API integration and the fundamentals of retrieval-augmented generation (RAG).',
  university: 'Kannur University',
  certification: 'Data Science and Artificial Intelligence',
  academy: 'Winstud Academy, CB Tech, Cochin',
  trainingDates: 'July 2023 – December 2023',
  training: [
    'Python for Data Science',
    'Machine Learning',
    'Data Analytics',
    'Computer Vision',
    'Artificial Intelligence',
    'Predictive Modelling',
  ],
}
function publicLink(value: string | undefined, domain: string) {
  try {
    const url = new URL(value || '')
    return url.protocol === 'https:' &&
      [domain, 'www.' + domain].includes(url.hostname) &&
      !url.username &&
      !url.password
      ? url.href
      : ''
  } catch {
    return ''
  }
}
export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'shidinshyju3545@gmail.com',
  github: publicLink(process.env.NEXT_PUBLIC_GITHUB_URL, 'github.com'),
  linkedin: publicLink(
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      'https://www.linkedin.com/in/shidin-shyju-132397229',
    'linkedin.com',
  ),
}
export const experience = [
  {
    title: 'Odoo Developer',
    company: 'Odox Soft Hub',
    dates: 'March 2025 – Present',
    summary:
      'Develop and support Odoo solutions for UAE and Indian clients, from the first requirements discussion through production maintenance.',
    notes: [
      'Design, build and deploy custom modules across Odoo 15–19. Extend Accounting, CRM, Sales, Inventory, Purchase, Manufacturing and HR to match client workflows.',
      'Customize bills of materials, manufacturing orders and work orders. Connect component consumption and stock movements to purchasing and accounting so teams can track production costs.',
      'Adapt invoice generation and invoice documents for ZATCA e-invoicing. Handle VAT requirements and regional localization on UAE implementations.',
      'Build multi-model wizards and Excel/CSV import workflows for loading business records into Odoo. Diagnose validation failures, mismatched data and ORM issues in production.',
      'Design QWeb PDFs for invoices, purchase orders, delivery slips and quotations. Build web reports with computed fields and dynamic groupings across models.',
      'Develop Odoo backend themes, integrate third-party services through REST APIs and manage connector settings at runtime. Apply computer vision to automate parking check-in and billing.',
      'Refactor custom modules during upgrades, migrate records and run regression tests. Gather feedback in user acceptance testing (UAT), demonstrate changes across time zones, train users and write technical specifications, module guides and API documentation.',
    ],
  },
  {
    title: 'Data Analyst',
    company: 'Competitive Cracker Pvt. Ltd., Kochi',
    dates: 'June 2024 – December 2024',
    summary:
      'Prepared business data for analysis and translated findings into dashboards and reports for executive leadership.',
    notes: [
      'Collected data from surveys and software systems, then cleaned and preprocessed the source records for consistent analysis.',
      'Used Excel and statistical methods to investigate trends and patterns in business performance.',
      'Built charts, graphs and interactive Power BI dashboards to communicate findings to business stakeholders.',
      'Prepared executive reports highlighting key trends and predictive insights to support decision-making.',
    ],
  },
  {
    title: 'Data Science & AI Trainee',
    company: 'Winstud Academy, CB Tech, Cochin',
    dates: 'July 2023 – December 2023',
    summary:
      'Completed six months of practical training in data preparation, exploratory analysis and predictive modelling.',
    notes: [
      'Extracted data from multiple sources and used Python tools to organize, clean and validate it before analysis.',
      'Explored patterns in datasets and built prediction systems as training exercises, gaining practical experience with machine learning and model evaluation.',
      'Worked with image data and computer vision techniques that later informed the number plate recognition project.',
    ],
  },
]
export const skills = [
  {
    name: 'ERP Development',
    context: 'Professional practice',
    icon: 'gear',
    items: [
      'Odoo ERP',
      'Odoo ORM',
      'QWeb',
      'Manufacturing',
      'Accounting',
      'CRM',
      'Sales',
      'Inventory',
      'Purchase',
      'HR and Payroll',
      'ZATCA e-invoicing',
      'Odoo 15–19',
      'VAT localization',
      'Production planning',
    ],
    detail:
      'Developed modules for Enterprise clients across Odoo 15–19, with experience in Enterprise and Community editions. Manufacturing work covered bills of materials, work orders, production planning and the links between stock consumption and costing.',
  },
  {
    name: 'Programming & Backend',
    context: 'Engineering toolkit',
    icon: 'code',
    items: [
      'Python',
      'Django',
      'JavaScript',
      'XML',
      'HTML',
      'CSS and SCSS',
      'OWL',
      'REST APIs',
      'JSON-RPC',
      'XML-RPC',
      'Webhooks',
      'WebSockets',
      'Excel/CSV imports',
      'Third-party connectors',
    ],
    detail:
      'Used Python and the Odoo ORM for business logic, imports and multi-model wizards. Built Django shopping workflows and REST integrations with runtime-configurable endpoints. JavaScript and OWL are foundational skills.',
  },
  {
    name: 'Odoo UI & Reporting',
    context: 'Professional practice',
    icon: 'chart',
    detail:
      'Built branded Odoo 18 backend themes using QWeb, SCSS/CSS and JavaScript. Used QWeb templates for printable business documents and computed fields and groupings for management dashboards.',
    items: [
      'QWeb PDF reports',
      'QWeb web reports',
      'Custom backend themes',
      'SCSS/CSS',
      'Computed fields',
      'Dynamic groupings',
    ],
  },
  {
    name: 'Databases',
    context: 'Engineering toolkit',
    icon: 'database',
    items: [
      'PostgreSQL',
      'MySQL',
      'SQL',
      'Database modelling',
      'Schema design',
      'Query optimization',
      'ORM mapping',
    ],
    detail:
      'Worked with PostgreSQL schema design, query optimization and ORM mappings in Odoo. Other database work includes SQL for the shopping application, data modelling and MySQL.',
  },
  {
    name: 'Data Analytics & BI',
    context: 'Professional practice and project work',
    icon: 'chart',
    items: [
      'Microsoft Excel',
      'Microsoft Power BI',
      'Data Analysis',
      'Business Analytics',
      'Data Cleaning',
      'Data Modelling',
      'Data Visualization',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Statistical analysis',
      'Executive reporting',
    ],
    detail:
      'Used Excel for data preparation and statistical analysis and Power BI for interactive dashboards. With Pandas, NumPy and Matplotlib, explored datasets, prepared model inputs and visualized patterns.',
  },
  {
    name: 'Artificial Intelligence & Data Science',
    context: 'Training and applied projects',
    icon: 'scan',
    items: [
      'Machine Learning',
      'Artificial Intelligence',
      'Scikit-learn',
      'Natural Language Processing',
      'Computer Vision',
      'OpenCV',
      'OCR',
      'Automatic Number Plate Recognition',
      'Generative AI',
      'LLM API Integration',
      'Prompt Engineering',
      'RAG Fundamentals',
      'Object detection',
      'Model evaluation',
    ],
    detail:
      'Applied OpenCV and OCR to vehicle plate recognition. Used machine learning for attrition, fare and price modelling. Training includes NLP, LLM APIs and prompt engineering, with foundational knowledge of retrieval-augmented generation.',
  },
  {
    name: 'Development Tools',
    context: 'Engineering toolkit',
    icon: 'tools',
    items: [
      'Git',
      'GitHub',
      'Linux',
      'VS Code',
      'Nginx',
      'Odoo.sh',
      'ChatGPT',
      'Claude',
      'Gemini',
      'GitHub Copilot',
    ],
    detail:
      'Used Git, Linux, VS Code, Nginx and Odoo.sh in development and delivery. Used AI assistants for coding, debugging and documentation. Wrote technical specifications, module guides and API documentation.',
  },
]
export const categories = [
  'All Projects',
  'ERP Development',
  'Backend Development',
  'Data Analytics',
  'Data Science & AI',
  'Web Applications',
] as const
type Category = (typeof categories)[number]
export type Project = {
  slug: string
  title: string
  short: string
  categories: Category[]
  art: string
  problem: string
  overview: string
  technologies: string[]
  flow: string[]
  approach: string
  year?: string
  features: string[]
}
export const projects: Project[] = [
  {
    slug: 'ai-parking-management',
    title:
      'AI Parking Management System with Automatic Number Plate Recognition',
    short: 'AI Parking Management',
    categories: ['ERP Development', 'Data Science & AI'],
    art: 'parking',
    problem:
      'Parking attendants need to track vehicles, occupied slots and time on site. Re-entering a plate at the gate and again for billing duplicates work.',
    overview:
      'Built an Odoo parking module that connects camera-based plate recognition to check-in, check-out and accounting.',
    technologies: ['Odoo', 'Computer Vision', 'OCR', 'Odoo Accounting'],
    flow: [
      'Camera image → plate text',
      'Vehicle and parking stay',
      'Duration-based fee → invoice',
    ],
    features: [
      'Automatic check-in and check-out from recognized plates',
      'Slot allocation and parking tickets',
      'Duration-based fees and accounting invoices',
    ],
    approach:
      'The camera image supplies the plate text for an Odoo vehicle record. The parking module uses the stay to allocate a slot, issue a ticket and calculate the charge on exit. Accounting uses the resulting fee to generate an invoice.',
    year: '2025',
  },
  {
    slug: 'odoo-manufacturing',
    title: 'Odoo Manufacturing Module Customization',
    short: 'Odoo Manufacturing',
    categories: ['ERP Development'],
    art: 'factory',
    problem:
      'Production staff needed Odoo manufacturing orders to reflect the components and operations used on the shop floor. Purchasing, stock and accounting needed the same production data.',
    overview:
      'Extended Odoo Enterprise manufacturing at Odox Soft Hub to connect production orders with component movements and costs.',
    technologies: [
      'Odoo Enterprise',
      'Manufacturing',
      'Inventory',
      'Purchase',
      'Accounting',
    ],
    flow: [
      'Bill of materials',
      'Manufacturing order → work orders',
      'Consumption, stock and costs',
    ],
    features: [
      'Production-specific bills of materials',
      'Manufacturing and work-order customization',
      'Component consumption, stock movements and cost tracking',
    ],
    approach:
      'Customized bills of materials, manufacturing orders and work orders around the production process. Connected component consumption with Inventory, purchasing activity with Purchase, and production cost tracking with Accounting.',
  },
  {
    slug: 'ibm-hr-analytics',
    title: 'IBM HR Analytics — Employee Attrition Modelling',
    short: 'Employee Attrition Modelling',
    categories: ['Data Analytics', 'Data Science & AI'],
    art: 'chart',
    problem:
      'Employee departures are a particular concern for service organizations that depend on experienced staff. HR teams need to understand which employee characteristics are associated with attrition.',
    overview:
      'Used the IBM HR Analytics dataset to explore factors associated with employee attrition and model the attrition outcome in Python.',
    technologies: ['Python', 'Data Analysis', 'Machine Learning'],
    flow: [
      'Employee attributes',
      'Exploratory analysis',
      'Attrition modelling',
    ],
    features: [
      'Exploration of employee characteristics',
      'Preparation of employee records for modelling',
      'Analysis of factors associated with attrition',
    ],
    approach:
      'Treated employee attributes as model inputs and attrition as the outcome. The analysis focused on patterns associated with departures and what those patterns could tell an HR team investigating retention.',
  },
  {
    slug: 'zatca-e-invoicing',
    title: 'ZATCA E-Invoicing Implementation',
    short: 'ZATCA E-Invoicing',
    categories: ['ERP Development'],
    art: 'invoice',
    problem:
      'The standard invoice workflow needed changes to handle Saudi electronic invoicing requirements within Odoo Enterprise.',
    overview:
      'Adapted Odoo invoice generation and document layouts for ZATCA e-invoicing.',
    technologies: ['Odoo Enterprise', 'Accounting', 'ZATCA e-invoicing'],
    flow: [
      'Accounting record',
      'Adapted invoice generation',
      'Electronic invoice document',
    ],
    features: [
      'Changes to invoice generation',
      'Electronic invoicing within the accounting workflow',
      'Invoice document customization',
    ],
    approach:
      'Worked on the point where accounting records become issued invoices. Changes covered the generation workflow and the electronic document produced from the invoice data.',
  },
  {
    slug: 'odoo-backend-theme',
    title: 'Odoo 18 Custom Backend UI Theme',
    short: 'Odoo Backend Theme',
    categories: ['ERP Development', 'Web Applications'],
    art: 'screen',
    problem:
      'Users needed consistent branding and navigation across the Odoo backend while continuing to use standard modules.',
    overview:
      'Designed and implemented an Odoo 18 backend theme with a custom colour scheme, navigation and branding.',
    technologies: ['Odoo 18', 'QWeb', 'SCSS/CSS', 'JavaScript'],
    flow: [
      'QWeb templates',
      'Shared styles and interface behaviour',
      'Themed backend views',
    ],
    features: [
      'Branded backend screens',
      'Customized navigation and colours',
      'Compatibility with standard modules',
    ],
    approach:
      'Used QWeb templates for interface structure, SCSS/CSS for styling and JavaScript for interface behaviour. Designed the theme to remain compatible with standard Odoo modules and upgrades.',
    year: '2025',
  },
  {
    slug: 'odoo-enterprise-migration',
    title: 'Odoo 19 Enterprise Upgrade and Migration',
    short: 'Odoo 19 Migration',
    categories: ['ERP Development', 'Backend Development'],
    art: 'database',
    problem:
      'An existing UAE implementation needed to move to Odoo 19 Enterprise while preserving business workflows and the custom modules they depended on.',
    overview:
      'Led an Enterprise upgrade covering Accounting, Sales, Inventory and CRM for a UAE client.',
    technologies: ['Odoo 19 Enterprise', 'Python', 'Odoo ORM', 'PostgreSQL'],
    flow: [
      'Existing modules and records',
      'API refactor and data migration',
      'Regression testing → client UAT',
    ],
    features: [
      'Four business modules in scope',
      'ORM and deprecated-reference updates',
      'Data migration, regression testing and user acceptance',
    ],
    approach:
      'Refactored custom modules for changed APIs and ORM decorators, replaced deprecated field and model references, and migrated business data. Ran regression tests and client UAT before go-live.',
    year: '2025',
  },
  {
    slug: 'qweb-report-suite',
    title: 'Custom PDF and Web Report Suite',
    short: 'PDF & Web Report Suite',
    categories: ['ERP Development'],
    art: 'invoice',
    problem:
      'An Indian client needed branded operational documents as well as management reports combining data from different Odoo models.',
    overview:
      'Built a QWeb PDF and web reporting suite for an Odoo 18 Enterprise implementation.',
    technologies: ['Odoo 18 Enterprise', 'QWeb', 'XML', 'Odoo ORM'],
    flow: [
      'Business records',
      'Computed fields and QWeb templates',
      'PDF documents and web dashboards',
    ],
    features: [
      'Branded invoices, orders, slips and quotations',
      'Computed fields across models',
      'Interactive reports with dynamic groupings',
    ],
    approach:
      'Designed printable templates for invoices, purchase orders, delivery slips and sales quotations. For interactive dashboards, combined computed fields with dynamic groupings across models.',
    year: '2025',
  },
  {
    slug: 'api-runtime-configuration',
    title: 'API Integration and Runtime Configuration Refactoring',
    short: 'API Integration Refactoring',
    categories: ['Backend Development', 'ERP Development'],
    art: 'network',
    problem:
      'An external order platform needed to exchange order and stock data with Odoo. Changing a hardcoded connector endpoint also required a code change.',
    overview:
      'Integrated an external order management platform with Odoo 16 Enterprise Sales and Inventory for an Indian client.',
    technologies: [
      'Odoo 16 Enterprise',
      'Python',
      'REST APIs',
      'Odoo system parameters',
    ],
    flow: [
      'External order platform',
      'Runtime-configured connector',
      'Odoo Sales and Inventory',
    ],
    features: [
      'Order synchronization with Sales',
      'Stock reconciliation with Inventory',
      'Endpoint changes without redeployment',
    ],
    approach:
      'Moved endpoint settings into Odoo system parameters so configuration changes could take effect at runtime. Used the connector to synchronize sales orders and reconcile stock with the external platform.',
    year: '2024',
  },
  {
    slug: 'uber-fare-prediction',
    title: 'Uber Fare Prediction',
    short: 'Uber Fare Prediction',
    categories: ['Data Science & AI', 'Data Analytics'],
    art: 'chart',
    problem:
      'Passengers unfamiliar with a city need an estimate of travel costs before deciding on a trip.',
    overview:
      'Developed a Python fare prediction project that uses trip data to estimate what a passenger would pay.',
    technologies: ['Python', 'Data Science', 'Machine Learning'],
    flow: ['Trip data', 'Prediction model', 'Estimated passenger fare'],
    features: [
      'Trip-based fare estimation',
      'Numerical prediction in Python',
      'Passenger-facing fare calculator concept',
    ],
    approach:
      'Framed the task as predicting a numerical fare from journey information. The proposed calculator presents the estimate in terms useful to a passenger planning travel.',
  },
  {
    slug: 'laptop-price-prediction',
    title: 'Laptop Price Prediction',
    short: 'Laptop Price Prediction',
    categories: ['Data Science & AI', 'Data Analytics'],
    art: 'screen',
    problem:
      'Laptop buyers have to compare products with different specifications and understand how those differences relate to price.',
    overview:
      'Modelled laptop prices from technical specifications and product features using Python and machine learning.',
    technologies: ['Python', 'Exploratory Data Analysis', 'Machine Learning'],
    flow: [
      'Product specifications',
      'Exploratory analysis and feature preparation',
      'Predicted laptop price',
    ],
    features: [
      'Exploration of technical specifications',
      'Preparation of product attributes',
      'Machine learning price estimation',
    ],
    approach:
      'Used exploratory data analysis to study the specifications and their relationship to price. Prepared the product attributes as inputs for machine learning models that estimate a laptop’s price.',
  },
  {
    slug: 'automatic-number-plate-recognition',
    title: 'AI-Based Automatic Number Plate Recognition',
    short: 'Number Plate Recognition',
    categories: ['Data Science & AI'],
    art: 'parking',
    problem:
      'Vehicle identifiers captured by a camera must be converted to text before they can be used in a business record.',
    overview:
      'Applied computer vision and optical character recognition to read vehicle number plates from images.',
    technologies: ['Computer Vision', 'OpenCV', 'OCR'],
    flow: ['Camera image', 'Plate region → OCR', 'Recognized plate text'],
    features: [
      'Vehicle image processing',
      'Plate localization and text recognition',
      'Connection to the Odoo parking workflow',
    ],
    approach:
      'The recognition stage identifies the plate region in a vehicle image and reads its characters with OCR. This is the vision component used by the Odoo parking management project to match a plate to a record.',
  },
  {
    slug: 'zonecart',
    title: 'ZoneCart — E-commerce Platform',
    short: 'ZoneCart',
    categories: ['Web Applications', 'Backend Development'],
    art: 'cart',
    problem:
      'Online shoppers need to move from finding products to selecting items and placing an order.',
    overview:
      'ZoneCart is an e-commerce web application organized around the catalog, cart and order stages of shopping.',
    technologies: ['Web Applications', 'E-commerce'],
    flow: ['Product catalog', 'Shopping cart', 'Order'],
    features: ['Product browsing', 'Cart management', 'Order flow'],
    approach:
      'A shopper browses the catalog, adds a product to a cart and carries that selection through to an order. These three steps define the scope of the application.',
  },
  {
    slug: 'smart-shopping-qr',
    title: 'Smart Shopping Application with Advanced QR Code Techniques',
    short: 'QR Smart Shopping',
    categories: ['Web Applications'],
    art: 'qr',
    problem:
      'Shoppers need information on products available from different shops and a way to access purchasing and stitching services online.',
    overview:
      'Built a QR-based shopping application that brings shop product information, purchasing and online stitching into one web platform.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'Django',
      'SQL',
      'QR Codes',
    ],
    flow: [
      'Product QR code',
      'Django and SQL product lookup',
      'Shop information and purchase workflow',
    ],
    features: [
      'Product information from multiple shops',
      'QR-based product identification and online purchasing',
      'Online stitching services',
    ],
    approach:
      'Used HTML, CSS and JavaScript for the web interface and Python/Django with SQL for the application and data layers. QR codes connect the shopping experience with product information from participating shops.',
  },
]
export const paths = [
  '/',
  '/about',
  '/skills',
  '/experience',
  '/projects',
  '/education',
  '/contact',
  ...projects.map((p) => '/projects/' + p.slug),
]
