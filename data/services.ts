export interface ServiceDefinition {
  name: string;
  slug: string;
  summary: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  growthDetails?: {
    includes: string;
    deliverables: string[];
    process: string[];
    channels: string[];
    audience: string[];
    faqs: { question: string; answer: string }[];
  };
}

export const dashboardManagedServiceSlugs: ReadonlySet<string> = new Set([
  "seo-services",
  "aso-app-store-optimization",
  "performance-marketing",
  "mobile-app-user-acquisition",
  "oem-marketing",
  "dsp-marketing",
  "affiliate-marketing",
]);

export const services: ServiceDefinition[] = [
  {
    name: "Web App Development",
    slug: "web-app-development",
    summary: "Custom web applications built around your business and customers.",
    description:
      "Plan, build, and improve responsive web applications with clear user journeys, reliable integrations, and maintainable engineering.",
    metaTitle: "Web App Development Services",
    metaDescription:
      "Build responsive, scalable web applications with Bytzon's product and engineering team.",
  },
  {
    name: "Mobile App Development",
    slug: "mobile-app-development",
    summary: "iOS and Android applications designed for real-world use.",
    description:
      "From product planning and interface design to development and release, create mobile experiences that are useful, dependable, and ready to grow.",
    metaTitle: "Mobile App Development Services",
    metaDescription:
      "Design and develop iOS and Android apps with Bytzon's mobile product team.",
  },
  {
    name: "AI & Machine Learning",
    slug: "ai-machine-learning-solutions",
    summary: "Practical AI and machine-learning solutions for your workflows.",
    description:
      "Identify valuable opportunities for automation and intelligence, then build AI features that fit your data, systems, and business processes.",
    metaTitle: "AI & Machine Learning Solutions",
    metaDescription:
      "Explore practical AI and machine-learning development services from Bytzon.",
  },
  {
    name: "Blockchain Development",
    slug: "blockchain-development",
    summary: "Blockchain applications and smart-contract engineering.",
    description:
      "Develop and integrate blockchain products with an emphasis on clear requirements, secure implementation, and dependable user experiences.",
    metaTitle: "Blockchain Development Services",
    metaDescription:
      "Build blockchain applications and smart contracts with Bytzon's engineering team.",
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    summary: "Coordinated digital campaigns to reach and convert your audience.",
    description:
      "Bring organic, paid, and content channels together around clear goals, consistent measurement, and ongoing campaign improvement.",
    metaTitle: "Digital Marketing Services",
    metaDescription:
      "Grow your online presence with measurable digital marketing strategies from Bytzon.",
    growthDetails: {
      includes:
        "Digital marketing brings organic search, paid media, social, and content activity together around clear business goals. We assess your audience and existing channels, establish useful measurement, and coordinate campaign improvements across the customer journey.",
      deliverables: [
        "Channel and audience assessment",
        "Campaign goals, measurement, and reporting plan",
        "Content and paid-media recommendations",
        "Campaign calendar and testing priorities",
        "Regular performance review and next-step actions",
      ],
      process: [
        "Set objectives, audience priorities, and realistic success measures.",
        "Review existing channels, creative, landing pages, and analytics.",
        "Build a coordinated plan and launch agreed campaign tests.",
        "Review results with your team and adjust the channel mix.",
      ],
      channels: ["Organic search", "Google Ads", "Meta and social media", "Email and content marketing", "Web analytics"],
      audience: ["Small businesses building a digital presence", "Teams coordinating multiple marketing channels", "Organizations seeking clearer campaign measurement"],
      faqs: [
        { question: "Which digital marketing channels do you manage?", answer: "The channel mix is based on your audience and goals and may include SEO, paid media, social, content, and email." },
        { question: "Can you work with our existing marketing team?", answer: "Yes. We can complement your internal team, coordinate specialists, or focus on a defined channel or project." },
        { question: "How do you report campaign performance?", answer: "We agree on relevant measures before work begins and provide clear reporting with context, limitations, and recommended actions." },
        { question: "Do you guarantee leads or sales?", answer: "No. Results depend on factors including market demand, offer, budget, sales process, and channel conditions. We do not promise outcomes outside our control." },
      ],
    },
  },
  {
    name: "Game Development",
    slug: "game-development",
    summary: "Engaging game experiences built for your audience and platform.",
    description:
      "Shape your game concept into a polished experience through thoughtful design, production, and engineering for your target platforms.",
    metaTitle: "Game Development Services",
    metaDescription:
      "Bring your game concept to life with Bytzon's game design and development services.",
  },
  {
    name: "IT Staffing Services",
    slug: "it-staffing-services",
    summary: "Technical talent to complement your existing team.",
    description:
      "Add engineering capacity to your project with support tailored to your technical requirements, collaboration style, and delivery goals.",
    metaTitle: "IT Staffing Services",
    metaDescription:
      "Find technical staffing support for your engineering projects with Bytzon.",
  },
  {
    name: "SaaS Product Services",
    slug: "saas-product-services",
    summary: "Product strategy and engineering for SaaS businesses.",
    description:
      "Build and evolve SaaS products with product-focused planning, customer-centered experiences, and scalable application engineering.",
    metaTitle: "SaaS Product Development Services",
    metaDescription:
      "Plan, build, and scale SaaS products with Bytzon's product engineering services.",
  },
  {
    name: "WordPress & Shopify",
    slug: "wordpress-and-shopify-services",
    summary: "Flexible content and commerce experiences on WordPress and Shopify.",
    description:
      "Create and improve business websites and online stores with custom design, integrations, and practical content-management workflows.",
    metaTitle: "WordPress & Shopify Services",
    metaDescription:
      "Build and improve WordPress websites and Shopify stores with Bytzon.",
  },
  {
    name: "SEO Services",
    slug: "seo-services",
    summary: "Improve search visibility with a strategy grounded in your audience.",
    description:
      "Build a sustainable organic-search foundation through technical improvements, useful content planning, and ongoing performance measurement.",
    metaTitle: "SEO Services | Search Engine Optimization",
    metaDescription:
      "Improve organic visibility with technical SEO, content strategy, and measurement from Bytzon.",
    growthDetails: {
      includes:
        "Search Engine Optimization (SEO) improves how useful, relevant pages are discovered in organic search. We review technical foundations, search intent, content quality, and site structure, then prioritize work by expected impact and effort.",
      deliverables: [
        "Technical and on-page SEO audit",
        "Search intent, keyword, and competitor research",
        "Content architecture and optimization recommendations",
        "Prioritized implementation roadmap",
        "Search performance reporting and next steps",
      ],
      process: [
        "Understand your business, audience, site, and search goals.",
        "Audit crawlability, indexation, site structure, and current content.",
        "Prioritize fixes and content opportunities with your team.",
        "Measure organic visibility and refine the roadmap over time.",
      ],
      channels: ["Google Search", "Bing", "Google Search Console", "Bing Webmaster Tools", "Web analytics"],
      audience: ["Businesses building long-term organic visibility", "Sites with technical or content gaps", "Teams planning sustainable non-paid acquisition"],
      faqs: [
        { question: "How long does SEO take to show results?", answer: "Timing varies with competition, site history, implementation speed, and the work required. SEO is an ongoing channel, not an instant-results guarantee." },
        { question: "Do you guarantee search rankings?", answer: "No. Search rankings are controlled by search engines and cannot be guaranteed. We focus on sound practices, measurable improvements, and transparent reporting." },
        { question: "Can you work with our developers and writers?", answer: "Yes. Recommendations can be delivered for your team to implement, or we can agree on hands-on support where available." },
        { question: "What do you need to start?", answer: "We begin with your goals, website access where appropriate, analytics and search-console access, and any existing content or technical documentation." },
      ],
    },
  },
  {
    name: "ASO (App Store Optimization)",
    slug: "aso-app-store-optimization",
    summary: "Make your app easier to discover and understand in app stores.",
    description:
      "Improve app-store listing quality through keyword research, clear creative messaging, conversion-focused listing improvements, and iteration.",
    metaTitle: "ASO Services | App Store Optimization",
    metaDescription:
      "Improve app discovery and listing conversion with Bytzon's app store optimization services.",
    growthDetails: {
      includes:
        "App Store Optimization (ASO) improves how your app is discovered and understood in Apple App Store and Google Play search and browse experiences. We use audience and keyword research to shape clear, accurate store listings and test improvements against store performance.",
      deliverables: [
        "Store listing and competitor audit",
        "Keyword research and metadata recommendations",
        "Conversion-focused title, subtitle, and description drafts",
        "Creative and screenshot recommendations",
        "Performance review and prioritized iteration plan",
      ],
      process: [
        "Review your app, audience, category, and current store presence.",
        "Research relevant search terms, competitors, and listing opportunities.",
        "Prepare platform-specific listing and creative recommendations.",
        "Measure visibility and conversion signals, then refine the plan.",
      ],
      channels: ["Apple App Store", "Google Play", "Store listing experiments", "Ratings and review insights"],
      audience: ["Mobile app teams preparing to launch", "Apps with low store discovery", "Teams improving listing conversion"],
      faqs: [
        { question: "What does ASO improve?", answer: "ASO focuses on app-store discoverability and listing conversion. Results depend on competition, app quality, store changes, and the strength of your existing listing." },
        { question: "Do you work with both major app stores?", answer: "Yes. Recommendations can cover Apple App Store and Google Play, with metadata tailored to each platform." },
        { question: "Do you create app screenshots?", answer: "We can provide screenshot messaging and creative direction; production can be scoped to your brand assets and workflow." },
        { question: "How soon can we measure a change?", answer: "Store data availability and traffic vary. We agree on a measurement window based on your baseline and expected volume." },
      ],
    },
  },
  {
    name: "Performance Marketing",
    slug: "performance-marketing",
    summary: "Paid campaigns optimized against meaningful business outcomes.",
    description:
      "Plan, launch, and refine paid campaigns using clear measurement, audience insights, creative testing, and transparent performance reporting.",
    metaTitle: "Performance Marketing Services",
    metaDescription:
      "Run measurable, conversion-focused paid campaigns with Bytzon's performance marketing team.",
    growthDetails: {
      includes:
        "Performance marketing connects paid media investment to measurable outcomes. We help set campaign goals, structure audiences and creative tests, check conversion tracking, and use performance data to guide ongoing optimization.",
      deliverables: [
        "Channel and campaign strategy",
        "Campaign structure, audience, and budget recommendations",
        "Conversion measurement and tracking checklist",
        "Creative test plan and experiment log",
        "Regular performance report with next actions",
      ],
      process: [
        "Agree on business outcomes, target audience, budget, and measurement.",
        "Review the landing experience, analytics, and campaign readiness.",
        "Launch controlled campaigns and test audiences and creative.",
        "Review results, share decisions, and adjust investment transparently.",
      ],
      channels: ["Google Ads", "Meta Ads", "TikTok Ads", "LinkedIn Ads", "Analytics and conversion platforms"],
      audience: ["Businesses seeking accountable paid acquisition", "Teams launching a new offer", "Marketing teams needing testing and reporting support"],
      faqs: [
        { question: "Which channels should we use?", answer: "Channel selection follows your audience, offer, budget, and conversion path rather than a fixed package." },
        { question: "Do you guarantee a return on ad spend?", answer: "No responsible provider can guarantee a specific return. We set measurable targets, explain assumptions, and report results honestly." },
        { question: "Can you work with our existing ad accounts?", answer: "Yes. We can review existing accounts and work with access granted by your team." },
        { question: "What do you need before launch?", answer: "We typically need campaign goals, audience context, creative inputs, landing pages, budgets, and access to relevant measurement tools." },
      ],
    },
  },
  {
    name: "Mobile App User Acquisition",
    slug: "mobile-app-user-acquisition",
    summary: "Reach and acquire the right users for your mobile application.",
    description:
      "Develop a mobile acquisition plan across relevant channels, then learn from campaign and in-app performance to improve user growth.",
    metaTitle: "Mobile App User Acquisition Services",
    metaDescription:
      "Grow your mobile app audience with user acquisition strategy and campaign optimization from Bytzon.",
    growthDetails: {
      includes:
        "Mobile app user acquisition plans and manages campaigns intended to bring relevant users into an app. Work can include channel selection, install and in-app event measurement, audience and creative testing, and coordination with product teams on the onboarding journey.",
      deliverables: [
        "Acquisition opportunity and channel assessment",
        "Campaign and audience structure",
        "Install and in-app event measurement plan",
        "Creative testing roadmap",
        "Cohort and campaign performance reporting",
      ],
      process: [
        "Understand the app, target users, markets, and activation goals.",
        "Check attribution, events, consent, and store readiness.",
        "Run measured tests across suitable acquisition channels.",
        "Compare install quality and downstream engagement before scaling.",
      ],
      channels: ["Apple Search Ads", "Google App Campaigns", "Meta Ads", "TikTok Ads", "Mobile measurement partners"],
      audience: ["Apps preparing for launch", "Products seeking qualified installs", "Teams working to improve activation and early retention"],
      faqs: [
        { question: "Do you focus only on installs?", answer: "No. We align acquisition measurement with meaningful downstream events such as registration or first purchase when tracking permits." },
        { question: "Can you support both iOS and Android?", answer: "Yes. The channel mix and measurement plan are tailored to each platform and market." },
        { question: "What attribution setup is needed?", answer: "Requirements depend on your app and channels. We review your analytics and mobile measurement setup before campaigns scale." },
        { question: "Can you promise a target cost per install?", answer: "We can use target ranges for planning, but actual costs vary by market, category, audience, creative, and auction conditions." },
      ],
    },
  },
  {
    name: "OEM Marketing",
    slug: "oem-marketing",
    summary: "Reach relevant audiences through OEM and device partnerships.",
    description:
      "Plan OEM marketing activity around your product, audience, and partner requirements, with careful campaign setup and measurement.",
    metaTitle: "OEM Marketing Services",
    metaDescription:
      "Explore OEM marketing strategy and campaign support tailored to your product with Bytzon.",
    growthDetails: {
      includes:
        "Original Equipment Manufacturer (OEM) marketing helps apps and digital products reach users through eligible device, manufacturer, and distribution partnerships. We assess partner fit, campaign requirements, user experience, and measurement before recommending a rollout.",
      deliverables: [
        "OEM channel and partner-fit assessment",
        "Campaign requirements and integration checklist",
        "Placement, targeting, and creative recommendations",
        "Measurement and quality-control plan",
        "Partner and campaign review summary",
      ],
      process: [
        "Review the product, markets, audience, and OEM objectives.",
        "Assess potential partners, inventory, and technical requirements.",
        "Plan a controlled test with clear attribution and quality checks.",
        "Evaluate results and recommend whether to refine or expand.",
      ],
      channels: ["Device manufacturer placements", "Preload and app-store opportunities", "OEM partner networks", "Regional distribution partners"],
      audience: ["Apps exploring device distribution", "Brands seeking additional app discovery", "Teams evaluating OEM partnerships in new markets"],
      faqs: [
        { question: "What does OEM mean in this service?", answer: "OEM refers to an original equipment manufacturer and its eligible device or distribution opportunities." },
        { question: "Can you guarantee placement with a manufacturer?", answer: "No. Access, eligibility, inventory, and commercial terms are controlled by each partner." },
        { question: "Is OEM marketing suitable for every app?", answer: "It depends on product fit, geography, technical readiness, and partner requirements. We assess these before recommending a test." },
        { question: "How is performance measured?", answer: "Measurement is agreed with the partner and may include delivery, installs, activation, and other permitted quality indicators." },
      ],
    },
  },
  {
    name: "DSP Marketing",
    slug: "dsp-marketing",
    summary: "Programmatic media campaigns supported by clear measurement.",
    description:
      "Use demand-side platform campaigns to reach relevant audiences, test creative and targeting, and monitor performance against agreed goals.",
    metaTitle: "DSP Marketing Services",
    metaDescription:
      "Plan and optimize programmatic campaigns with Bytzon's DSP marketing services.",
    growthDetails: {
      includes:
        "Demand-Side Platform (DSP) marketing uses programmatic media buying to reach selected audiences across available digital inventory. We support campaign planning, audience and placement controls, creative testing, brand-safety considerations, and performance reporting.",
      deliverables: [
        "Programmatic channel and audience plan",
        "Campaign setup and targeting recommendations",
        "Creative and frequency testing plan",
        "Brand-safety and placement review",
        "Delivery, engagement, and conversion reporting",
      ],
      process: [
        "Define the campaign objective, audience, geography, and constraints.",
        "Review creative, tracking, inventory, and brand-safety requirements.",
        "Launch a controlled campaign with agreed targeting and exclusions.",
        "Analyze delivery and outcomes, then document optimization actions.",
      ],
      channels: ["Display and video inventory", "Connected TV where available", "Private marketplace deals", "Programmatic audio and native where suitable"],
      audience: ["Advertisers with defined audiences and conversion goals", "Brands seeking programmatic reach", "Teams needing transparent placement and campaign reporting"],
      faqs: [
        { question: "What is a DSP?", answer: "A demand-side platform helps advertisers buy digital advertising inventory programmatically." },
        { question: "Which DSP platforms do you support?", answer: "Platform choice depends on account access, market, campaign needs, and client preference; we confirm this during discovery." },
        { question: "Can DSP campaigns use first-party audiences?", answer: "Where consent, platform rules, and technical setup allow, first-party segments may be incorporated with appropriate safeguards." },
        { question: "How do you address brand safety?", answer: "We agree on inventory controls, exclusions, suitability requirements, and review cadence before activation." },
      ],
    },
  },
  {
    name: "Affiliate Marketing",
    slug: "affiliate-marketing",
    summary: "Build and manage partnerships that support measurable growth.",
    description:
      "Develop an affiliate program with clear partner criteria, transparent tracking, relevant offers, and ongoing performance review.",
    metaTitle: "Affiliate Marketing Services",
    metaDescription:
      "Launch and grow a measurable affiliate marketing program with Bytzon.",
    growthDetails: {
      includes:
        "Affiliate marketing builds partnerships where approved publishers promote your offer under clear commercial terms. We help define partner fit, program rules, tracking, onboarding materials, and a review process that protects quality and brand standards.",
      deliverables: [
        "Program and commission-structure recommendations",
        "Publisher criteria and recruitment plan",
        "Partner onboarding and campaign materials",
        "Tracking and attribution checklist",
        "Quality, compliance, and performance review",
      ],
      process: [
        "Clarify the offer, margins, target customer, and program constraints.",
        "Select a suitable network or direct-partner approach.",
        "Set program terms, tracking, approvals, and partner resources.",
        "Review publisher quality and outcomes, then optimize the program.",
      ],
      channels: ["Affiliate networks", "Direct publisher partnerships", "Creator and content partnerships", "Partner tracking platforms"],
      audience: ["E-commerce and subscription businesses", "Brands with clear conversion economics", "Teams ready to manage partner offers and approvals"],
      faqs: [
        { question: "How are affiliate partners paid?", answer: "Commission models vary by product and economics; terms should be agreed before partners are recruited." },
        { question: "Can you guarantee a number of partners?", answer: "No. Publisher participation depends on offer fit, commission, audience, and network availability." },
        { question: "How do you prevent low-quality referrals?", answer: "Program rules, approval checks, tracking review, and ongoing partner monitoring help reduce unsuitable activity." },
        { question: "Do we need an affiliate platform?", answer: "A platform can support tracking and partner operations, but the right setup depends on program size and existing systems." },
      ],
    },
  },
];
