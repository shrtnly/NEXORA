export const heroCopy = {
  headline: 'Build Your Digital Presence.',
  headlinePrefix: 'Build Your',
  headlineAccent: 'Digital Presence.',
  support:
    'We help ambitious businesses design high-performing websites, strengthen search visibility, and turn digital attention into measurable growth.',
  primaryCta: 'Start a Project',
  secondaryCta: 'Explore Our Work',
  pillars: [
    {
      key: 'development',
      title: 'Web Development',
      subtitle: 'Modern websites & apps',
      href: '/services/web-development',
    },
    {
      key: 'seo',
      title: 'SEO',
      subtitle: 'Higher search visibility',
      href: '/services/seo',
    },
    {
      key: 'marketing',
      title: 'Digital Marketing',
      subtitle: 'Campaigns built for leads',
      href: '/services/digital-marketing',
    },
  ] as const,
};

export const aboutCopy = {
  eyebrow: 'About Innovex',
  heading: 'Building Digital Experiences',
  paragraphs: [
    'Innovex Digital Solutions is a focused digital agency founded by Mohammad Dawod Hossen, backed by a Computer Science & Engineering background and deep experience across business operations and technology.',
    'We help businesses build, improve, and grow their digital presence through Web Development, SEO, and Digital Marketing.',
    'By combining modern engineering with real-world business understanding, we create digital solutions that are not only visually refined, but also fast, discoverable, user-focused, and built around real business objectives.',
    'Let’s turn your digital presence into a lasting growth engine.',
  ],
  approachLead: 'Our approach is simple:',
  approachHighlight: 'Build something useful. Make it discoverable. Turn attention into opportunity.',
};

export const valuePropCopy = {
  eyebrow: 'The Growth Strategy',
  heading: 'A Website Is Just the Starting Line.',
  lead: 'Most businesses treat their website, SEO, and marketing as separate tasks—ending up with a site nobody finds or traffic that never converts. Real results happen when all three work as one connected system.',
  pillars: [
    {
      step: '01',
      tag: 'Foundation',
      title: 'A High-Performing Website',
      description:
        'Fast, mobile-first design and clear positioning that builds immediate trust and guides visitors toward contacting your team.',
      solves: 'Turns curious visitors into real enquiries',
    },
    {
      step: '02',
      tag: 'Discovery',
      title: 'Search Visibility (SEO)',
      description:
        'Technical SEO, local search optimization, and buyer-intent structure so customers find you on Google when they need your service.',
      solves: 'Brings consistent, high-intent organic traffic',
    },
    {
      step: '03',
      tag: 'Acceleration',
      title: 'Targeted Digital Marketing',
      description:
        'Strategic content, Google Business Profile optimization, and conversion-focused campaigns that amplify reach and demand.',
      solves: 'Creates predictable lead flow & momentum',
    },
  ],
  pipelineTitle: 'How the Innovex System Compounds Into Business Growth',
  flow: [
    { step: '01', label: 'WEBSITE', detail: 'Credible foundation' },
    { step: '02', label: 'SEO', detail: 'Google visibility' },
    { step: '03', label: 'TRAFFIC', detail: 'Qualified visitors' },
    { step: '04', label: 'LEADS', detail: 'Direct enquiries' },
    { step: '05', label: 'GROWTH', detail: 'New customers' },
  ],
  ctaPrompt: 'Not sure which stage is holding your business back?',
  ctaPrimary: 'Start a Project',
  ctaSecondary: 'Explore Services',
};

export const technologyGroups = [
  {
    category: 'Web & App Engineering',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Supabase',
      'PostgreSQL',
      'Firebase',
    ],
  },
  {
    category: 'CMS, Design & Cloud',
    items: [
      'WordPress',
      'Wix',
      'Shopify',
      'Figma',
      'AWS',
      'Vercel',
      'Cloudflare',
      'Git',
      'GitHub',
    ],
  },
  {
    category: 'SEO, Marketing & Analytics',
    items: [
      'Google Search Console',
      'Google Analytics 4',
      'Google Business Profile',
      'Google Ads',
      'Meta Ads',
      'Semrush',
      'Ahrefs',
      'Power BI',
      'Power Automate',
      'Excel',
    ],
  },
] as const;

export const technologies = technologyGroups.flatMap((group) => [...group.items]);

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your business model, audience and growth goals.',
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Define the right website, SEO and digital growth roadmap.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Design and engineer a fast, conversion-ready digital product.',
  },
  {
    number: '04',
    title: 'Optimize',
    description: 'Refine speed, technical SEO and visitor conversion journeys.',
  },
  {
    number: '05',
    title: 'Grow',
    description: 'Scale visibility and enquiries through continuous digital marketing.',
  },
];

export const whyWorkWithMe = [
  {
    title: 'Business-Focused',
    description: 'Every decision is tied to commercial outcomes, not just aesthetics or code.',
  },
  {
    title: 'Engineering-Led',
    description: 'Modern frameworks and clean architecture built for speed and longevity.',
  },
  {
    title: 'Unified Growth Strategy',
    description: 'Web development, SEO and digital marketing executed under one roof.',
  },
  {
    title: 'Direct Senior Access',
    description: 'Clear communication directly with the strategists and builders leading your project.',
  },
];

export const credibilityCopy = {
  eyebrow: 'Agency Credibility',
  headlineMetric: 'Built for Growth',
  headlineSub: 'Web Development • SEO • Digital Marketing',
  headlineSummary:
    'Innovex Digital Solutions unites modern web engineering, technical and local SEO, and conversion-focused digital marketing under one roof—helping businesses launch faster, rank higher on Google, and turn online attention into real client enquiries.',
  badges: [
    'Performance-First Web Engineering',
    'Technical & Local SEO Architecture',
    'Conversion-Driven Digital Marketing',
    'Direct Strategy & Ongoing Support',
  ],
};

export const faqs = [
  {
    question: 'What types of websites does Innovex Digital Solutions build?',
    answer:
      'We build business websites, corporate websites, landing pages, personal websites, SaaS platforms and custom web applications.',
  },
  {
    question: 'Do you provide SEO after launching the website?',
    answer: 'Yes. Technical and on-page SEO are built into development and can be continued as an ongoing growth engagement.',
  },
  {
    question: 'Do you offer digital marketing services?',
    answer:
      'Yes. Our digital marketing covers strategy, content planning, Google Business Profile optimization, lead generation and conversion improvements.',
  },
  {
    question: 'Can you redesign and modernize an existing website?',
    answer: 'Yes. We audit existing sites for speed, UX and SEO gaps before delivering a faster, higher-converting redesign.',
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Yes. We partner with businesses both locally and internationally through structured remote collaboration.',
  },
  {
    question: 'How do we start working together?',
    answer: 'Reach out via our contact form, email or WhatsApp for a short discovery conversation around your goals and timeline.',
  },
];

export const finalCtaCopy = {
  heading: 'Ready to Build Something Better?',
  description: "Let's discuss your business, your goals and how Innovex Digital Solutions can help you grow online.",
  primaryButton: 'Start a Project',
  secondaryButton: 'Book a Consultation',
};
