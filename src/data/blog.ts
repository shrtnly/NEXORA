export type BlogCategory =
  | 'Web Development'
  | 'SEO'
  | 'Digital Marketing'
  | 'Business Growth'
  | 'Website Strategy';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  sections: BlogSection[];
}

export const blogCategories: BlogCategory[] = [
  'Web Development',
  'SEO',
  'Digital Marketing',
  'Business Growth',
  'Website Strategy',
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-every-small-business-needs-a-professional-website',
    title: 'Why Every Small Business Needs a Professional Website',
    category: 'Business Growth',
    excerpt:
      'Social media gets attention, but your website builds trust, ranks on Google and turns curious visitors into paying customers 24/7.',
    readTime: '4 min read',
    publishedAt: '2026-11-01',
    sections: [
      {
        heading: 'First impressions happen before you ever speak to a client',
        paragraphs: [
          'When someone hears about your business—whether from a referral, an ad or a Google search—their very next step is almost always looking you up online. If they find a slow, outdated site or nothing at all, trust drops before you get a chance to explain how good your work really is.',
          'A professional website acts as your most reliable sales asset. It presents your services clearly, answers common questions and shows prospects that you take your business seriously.',
        ],
      },
      {
        heading: 'You own the platform and the customer journey',
        paragraphs: [
          'Social platforms change algorithms, limit organic reach and control how your brand is displayed. Your website is digital real estate you actually own.',
        ],
        bullets: [
          'Present your services without competitor ads sitting right beside them',
          'Capture enquiries directly into your inbox or CRM instead of losing DMs',
          'Show up on Google when high-intent buyers actively search for your service',
        ],
      },
      {
        heading: 'Built around business outcomes, not just aesthetics',
        paragraphs: [
          'A website does not need flashy gimmicks to perform well. What matters is clarity, speed on mobile phones, trustworthy presentation and obvious next steps—such as calling, messaging on WhatsApp or submitting an inquiry.',
        ],
      },
    ],
  },
  {
    slug: 'website-vs-facebook-page',
    title: 'Website vs Facebook Page: What Does Your Business Actually Need?',
    category: 'Website Strategy',
    excerpt:
      'A Facebook page is great for quick updates, but relying on it alone limits search visibility and conversion. Here is how they work together.',
    readTime: '5 min read',
    publishedAt: '2026-10-22',
    sections: [
      {
        heading: 'Why so many businesses start with only a Facebook page',
        paragraphs: [
          'Setting up a Facebook page takes ten minutes and costs nothing. For early validation or casual local updates, it works well. But as a business grows, relying exclusively on social media creates real ceilings.',
        ],
      },
      {
        heading: 'Where a Facebook page falls short',
        paragraphs: [
          'When customers search Google for a dental clinic, a travel agency or a B2B service provider, social pages rarely convert as well as a dedicated service website.',
        ],
        bullets: [
          'Poor Google search visibility compared to structured service pages',
          'Hard for buyers to browse structured pricing, packages or detailed case studies',
          'Low perceived authority for higher-ticket or corporate clients',
          'Declining organic reach forcing ongoing ad spend just to reach existing followers',
        ],
      },
      {
        heading: 'The winning combination: Social attention + Website conversion',
        paragraphs: [
          'You do not have to abandon Facebook or Instagram. Use social platforms to spark attention and stay top-of-mind, then send interested buyers to a fast, well-structured website built to answer questions and convert enquiries.',
        ],
      },
    ],
  },
  {
    slug: 'how-local-seo-helps-small-businesses',
    title: 'How Local SEO Helps Small Businesses Get More Customers',
    category: 'SEO',
    excerpt:
      'Practical steps to help clinics, agencies and local service providers show up when nearby customers search Google.',
    readTime: '5 min read',
    publishedAt: '2026-10-14',
    sections: [
      {
        heading: 'High-intent buyers search locally before they buy',
        paragraphs: [
          'People searching for "dental clinic near me", "travel agency in Dhaka" or "web developer for my business" are not browsing for entertainment—they have an immediate need and are comparing real options.',
          'Local SEO ensures your business appears cleanly in those moments, both in Google search results and map listings.',
        ],
      },
      {
        heading: 'Four foundations of effective Local SEO',
        paragraphs: ['You do not need complex tricks to get local fundamentals right:'],
        bullets: [
          'A completely filled-out, accurate Google Business Profile with clear service categories',
          'Dedicated website pages targeting each primary service and city/area you serve',
          'Fast mobile load speed and clear click-to-call / WhatsApp buttons',
          'Structured LocalBusiness / Organization schema markup so search engines understand your details clearly',
        ],
      },
      {
        heading: 'Compounding value over time',
        paragraphs: [
          'Unlike paid ads that stop the moment you pause your budget, local search visibility compounds. Every clear service page and satisfied customer review strengthens your footprint month after month.',
        ],
      },
    ],
  },
  {
    slug: '10-website-mistakes-that-cost-businesses-customers',
    title: '10 Website Mistakes That Cost Businesses Customers',
    category: 'Web Development',
    excerpt:
      'From vague headlines to slow mobile pages and hidden contact buttons—avoid these common conversion killers.',
    readTime: '6 min read',
    publishedAt: '2026-10-05',
    sections: [
      {
        heading: 'Why visitors leave within five seconds',
        paragraphs: [
          'Most website traffic bounces not because the business lacks quality, but because the website makes visitors work too hard to understand what is offered and how to take the next step.',
        ],
      },
      {
        heading: 'The 10 mistakes to fix first',
        paragraphs: ['Audit your own website against this checklist:'],
        bullets: [
          '01. Unclear headline that does not explain what you do and who you help',
          '02. Slow loading speed caused by unoptimized images and heavy scripts',
          '03. Cramped or broken mobile layout where buttons are hard to tap',
          '04. Missing or buried call-to-action buttons above the fold',
          '05. Generic stock photos that feel disconnected from your real business',
          '06. Missing trust signals—no real projects, clear process or credibility markers',
          '07. Ignoring basic SEO titles, headings and page structure',
          '08. Complicated contact forms with too many mandatory fields',
          '09. No quick mobile option like direct email or WhatsApp consultation',
          '10. Launching the site once and never improving it based on real user behavior',
        ],
      },
    ],
  },
  {
    slug: 'how-to-improve-your-business-website-conversion-rate',
    title: 'How to Improve Your Business Website Conversion Rate',
    category: 'Digital Marketing',
    excerpt:
      'Getting visitors is only half the job. Learn how sharper messaging, social proof and frictionless CTAs turn traffic into leads.',
    readTime: '5 min read',
    publishedAt: '2026-09-24',
    sections: [
      {
        heading: 'Traffic without conversion is wasted effort',
        paragraphs: [
          'Doubling your enquiries does not always require doubling your traffic. Often, tightening the clarity and flow of your existing website makes every visitor twice as likely to reach out.',
        ],
      },
      {
        heading: 'High-impact conversion improvements',
        paragraphs: ['Start with the changes that remove hesitation:'],
        bullets: [
          'Lead with customer outcomes rather than internal company jargon',
          'Limit each section to one clear next action so visitors never feel overwhelmed',
          'Show concrete examples of past work and explain how your process works step by step',
          'Answer top buyer objections right on the page with a crisp FAQ section',
        ],
      },
      {
        heading: 'Measure, learn and refine',
        paragraphs: [
          'When web development, SEO and digital marketing are managed under one strategy, every insight from search queries and visitor behavior feeds directly back into better pages and higher conversion.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

