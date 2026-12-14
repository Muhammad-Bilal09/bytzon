export interface ServiceDefinition {
  name: string;
  slug: string;
  summary: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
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
  },
  {
    name: "ASO, App Store Optimization",
    slug: "aso-app-store-optimization",
    summary: "Make your app easier to discover and understand in app stores.",
    description:
      "Improve app-store listing quality through keyword research, clear creative messaging, conversion-focused listing improvements, and iteration.",
    metaTitle: "ASO Services | App Store Optimization",
    metaDescription:
      "Improve app discovery and listing conversion with Bytzon's app store optimization services.",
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
  },
  {
    name: "App Growth / Mobile App User Acquisition",
    slug: "mobile-app-user-acquisition",
    summary: "Reach and acquire the right users for your mobile application.",
    description:
      "Develop a mobile acquisition plan across relevant channels, then learn from campaign and in-app performance to improve user growth.",
    metaTitle: "Mobile App User Acquisition Services",
    metaDescription:
      "Grow your mobile app audience with user acquisition strategy and campaign optimization from Bytzon.",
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
  },
];
