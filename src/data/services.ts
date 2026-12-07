export type ServiceSlug = 'web-development' | 'seo' | 'digital-marketing';

export interface ServiceItem {
  number: string;
  slug: ServiceSlug;
  title: string;
  description: string;
  cta: string;
  services: string[];
  seoTitle: string;
  seoDescription: string;
  headline: string;
  overview: string;
  idealFor: string[];
  deliverables: { title: string; detail: string }[];
}

export const servicesList: ServiceItem[] = [
  {
    number: '01',
    slug: 'web-development',
    title: 'Web Development',
    description:
      'Modern, responsive and conversion-focused websites built around your business goals.',
    cta: 'Explore Web Development',
    services: [
      'Business Websites',
      'Corporate Websites',
      'Landing Pages',
      'Personal Websites',
      'SaaS Applications',
      'Custom Web Applications',
      'React / Next.js Development',
      'API & Database Integration',
      'Performance Optimization',
    ],
    seoTitle: 'Web Development Services | Innovex Digital Solutions',
    seoDescription:
      'Modern, fast, conversion-focused business websites, SaaS platforms and custom web applications built by Innovex Digital Solutions.',
    headline: 'Websites & web applications engineered to convert visitors into clients.',
    overview:
      'Your website should do more than look polished—it should communicate value clearly, load fast on every phone, and guide visitors toward taking action. We design and engineer modern websites and custom web applications tailored around real business workflows.',
    idealFor: [
      'Businesses replacing an outdated or slow website',
      'Startups launching an MVP or SaaS platform',
      'Travel agencies, dental clinics, real estate & service companies',
      'Organizations needing custom portals, booking flows or dashboards',
    ],
    deliverables: [
      {
        title: 'Strategy-led UX & clean design',
        detail: 'Clear visual hierarchy and messaging built around what your customers look for before contacting you.',
      },
      {
        title: 'Modern engineering stack',
        detail: 'Built with Next.js, React, TypeScript, Tailwind CSS and Supabase/PostgreSQL for speed and reliability.',
      },
      {
        title: 'Mobile-first responsiveness',
        detail: 'Designed first for phone screens where most local and international buyers first discover you.',
      },
      {
        title: 'SEO & analytics foundation',
        detail: 'Semantic markup, clean URLs, schema data and fast Core Web Vitals baked in from launch day.',
      },
    ],
  },
  {
    number: '02',
    slug: 'seo',
    title: 'SEO',
    description:
      'Improve your search visibility, attract relevant visitors and build sustainable organic growth.',
    cta: 'Explore SEO',
    services: [
      'Technical SEO',
      'On-Page SEO',
      'Keyword Research',
      'Local SEO',
      'SEO Audits',
      'Content Strategy',
      'Google Search Console',
      'Performance Optimization',
    ],
    seoTitle: 'SEO Services — Technical, Local & On-Page SEO | Innovex Digital Solutions',
    seoDescription:
      'Technical SEO, local SEO, keyword research and site optimization by Innovex Digital Solutions to help your business rank higher and attract organic traffic.',
    headline: 'Be found by customers who are already searching for what you offer.',
    overview:
      'A well-designed website stays invisible without search strategy. We fix technical bottlenecks, structure pages around real customer search intent, and strengthen local and organic visibility so your business earns consistent traffic over time.',
    idealFor: [
      'Local clinics, agencies and service businesses wanting Google visibility',
      'Websites with low traffic or indexing issues in Search Console',
      'Companies launching new websites that need SEO built properly from day one',
      'Businesses tired of relying 100% on paid ads for every lead',
    ],
    deliverables: [
      {
        title: 'Full technical & on-page audit',
        detail: 'Identify crawl errors, slow pages, heading gaps, duplicate metadata and broken internal links.',
      },
      {
        title: 'Keyword & buyer-intent mapping',
        detail: 'Align service pages and blog articles with the exact queries your ideal customers type into Google.',
      },
      {
        title: 'Local SEO & schema markup',
        detail: 'Structured JSON-LD data, location signals and Google Business Profile alignment for local discovery.',
      },
      {
        title: 'Search Console tracking & iteration',
        detail: 'Clear visibility into impressions, queries, click-through rates and steady page improvements.',
      },
    ],
  },
  {
    number: '03',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      'Build a stronger digital presence and turn online attention into enquiries, leads and customers.',
    cta: 'Explore Digital Marketing',
    services: [
      'Digital Strategy',
      'Social Media Strategy',
      'Content Strategy',
      'Lead Generation',
      'Google Business Profile',
      'Campaign Strategy',
      'Conversion Optimization',
      'Marketing Automation',
    ],
    seoTitle: 'Digital Marketing & Growth Strategy | Innovex Digital Solutions',
    seoDescription:
      'Conversion-focused digital marketing, Google Business Profile optimization, content strategy and lead generation systems by Innovex Digital Solutions.',
    headline: 'Turn online attention into qualified enquiries, leads and customers.',
    overview:
      'Traffic only matters when it turns into real conversations and revenue. We align your website, Google presence, content and campaigns into a practical digital growth system designed around measurable enquiries.',
    idealFor: [
      'Businesses relying solely on a Facebook page without a proper funnel',
      'Service providers wanting consistent inbound enquiries and consultations',
      'Companies launching new offers, seasonal campaigns or local branches',
      'Founders who want one agency partner connecting website, SEO and marketing',
    ],
    deliverables: [
      {
        title: 'Cohesive digital growth roadmap',
        detail: 'Connect your website, search presence and social channels into one clear customer journey.',
      },
      {
        title: 'Conversion rate optimization',
        detail: 'Sharpen headlines, page structure, trust signals and inquiry flows so more visitors reach out.',
      },
      {
        title: 'Google Business Profile & local presence',
        detail: 'Optimize profiles, service listings and local touchpoints where nearby customers compare options.',
      },
      {
        title: 'Automated lead workflows',
        detail: 'Capture, route and follow up on enquiries cleanly without leads slipping through spreadsheets.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesList.find((s) => s.slug === slug);
}
