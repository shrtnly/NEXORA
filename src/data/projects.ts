export type ProjectSlug =
  | 'talento'
  | 'shrtnly'
  | 'beelesson'
  | 'travel-treasure'
  | 'elite-iconic'
  | 'toothfix-dental-clinic';

export interface ProjectItem {
  slug: ProjectSlug;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  liveUrl?: string;
  /** Populate only when verified metrics exist. */
  measuredResults?: string[];
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string[];
    solution: string;
    outcome: string;
  };
}

export const projectsList: ProjectItem[] = [
  {
    slug: 'talento',
    number: '01',
    name: 'Talento',
    category: 'Recruitment / Executive Search Platform',
    description: 'A modern digital platform for an executive search and recruitment business.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'],
    keyFeatures: [
      'SEO-friendly job publishing with structured job data',
      'Dedicated executive search & advisory flow',
      'Candidate application & pipeline management',
      'Admin management dashboard for hiring workflows',
    ],
    caseStudy: {
      overview:
        'Talento is a digital platform built for an executive search and recruitment business, bringing public job discovery, candidate applications and internal hiring pipelines into one cohesive system.',
      challenge:
        'Recruitment teams often lose momentum managing spreadsheets, disconnected job listings and email attachments. Roles struggle to rank on search engines when listings lack proper structure and metadata.',
      approach: [
        'Mapped the complete hiring journey from employer brief and role publication to candidate shortlisting.',
        'Architected jobs, applications and pipeline stages in PostgreSQL with Supabase authentication and storage.',
        'Built clean, search-indexed job pages with structured markup to improve organic discovery.',
        'Created an uncluttered admin workspace so recruiters can track and move candidates smoothly.',
      ],
      solution:
        'A modern recruitment web application combining public credibility for employers and applicants with a structured backend workflow for executive search operations.',
      outcome:
        'Delivered a clean, fast and scalable recruitment platform ready to support live job postings, organic candidate acquisition and organized hiring operations.',
    },
  },
  {
    slug: 'shrtnly',
    number: '02',
    name: 'Shrtnly',
    category: 'SaaS / Web Application',
    description: 'A modern URL shortening platform with links, QR codes, analytics and user profiles.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    keyFeatures: [
      'Custom short links & instant redirection',
      'Dynamic QR code generation for print & campaigns',
      'Click analytics dashboard for tracking engagement',
      'User profiles, link organization & built-in blog system',
    ],
    caseStudy: {
      overview:
        'Shrtnly is a SaaS link-management application designed to help creators, marketers and businesses shorten URLs, generate QR codes and understand link performance.',
      challenge:
        'Long campaign links look untrustworthy and leave teams blind to which channels drive actual clicks. Many existing tools are either bloated or lock basic QR and profile features behind complex tiers.',
      approach: [
        'Focused on the core user loop: create a clean link, share via URL or QR code, and review analytics.',
        'Implemented user authentication, link records and click tracking with Supabase.',
        'Designed a clean, responsive dashboard interface that works equally well on desktop and mobile.',
        'Included a built-in blog system to support organic SEO traffic and product education.',
      ],
      solution:
        'A streamlined SaaS product giving users fast short links, downloadable QR codes, link analytics and customizable profiles in one lightweight workspace.',
      outcome:
        'Built a production-ready SaaS foundation with a clear growth path through organic content and user-shared links.',
    },
  },
  {
    slug: 'beelesson',
    number: '03',
    name: 'BeeLesson',
    category: 'EdTech / SaaS',
    description:
      'A Bangla gamified micro-learning platform designed to make practical learning engaging and accessible.',
    technologies: ['React', 'Vite', 'Supabase'],
    keyFeatures: [
      'Bite-sized micro-lessons in Bangla for mobile learners',
      'Gamified Honey Drop rewards & Consistency Score',
      'Learning progress tracking across practical skill tracks',
      'Support for both free and premium learning paths',
    ],
    caseStudy: {
      overview:
        'BeeLesson is an EdTech platform delivering practical micro-lessons in Bangla covering digital safety, financial literacy and career skills through gentle gamification.',
      challenge:
        'Practical, everyday skill-building content in Bangla is limited, and traditional long video courses suffer from low completion rates—especially for mobile-first learners.',
      approach: [
        'Structured lessons into short, interactive sessions designed to take just a few minutes a day.',
        'Built a gamified progression system featuring Honey Drop rewards and a Consistency Score.',
        'Modeled user progress and free/premium content access cleanly in Supabase.',
        'Kept the frontend fast and lightweight for everyday mobile connections.',
      ],
      solution:
        'An accessible, engaging micro-learning web app that rewards daily consistency and lowers the barrier to practical education in Bangla.',
      outcome:
        'Established a clear, motivating learning experience designed for habit-forming retention and future content expansion.',
    },
  },
  {
    slug: 'travel-treasure',
    number: '04',
    name: 'Travel Treasure',
    category: 'Travel & Tourism',
    description:
      'A digital experience for a travel business offering flight booking, visa, hotel and travel services.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'SEO Architecture'],
    keyFeatures: [
      'Clear service architecture for flights, visas, hotels & transfers',
      'Dedicated corporate travel & travel insurance pathways',
      'Conversion-oriented enquiry journeys for travellers',
      'Search-friendly service pages built for travel queries',
    ],
    caseStudy: {
      overview:
        'Travel Treasure is a digital business platform built for a full-service travel company handling flight bookings, visa assistance, hotels, airport transfers, travel insurance and corporate travel.',
      challenge:
        'Multi-service travel agencies often struggle with cluttered pages where visitors cannot quickly locate the exact service they need or initiate an enquiry with confidence.',
      approach: [
        'Organized six core travel service lines into a clear, intuitive information architecture.',
        'Designed dedicated enquiry pathways separating leisure travellers from corporate travel accounts.',
        'Focused on clean mobile navigation, trust signals and SEO-friendly service descriptions.',
      ],
      solution:
        'A cohesive travel website ecosystem that presents complex travel offerings simply and guides visitors directly toward booking enquiries.',
      outcome:
        'Created a professional digital presence that makes every travel service easy to discover, understand and enquire about.',
    },
  },
  {
    slug: 'elite-iconic',
    number: '05',
    name: 'Elite Iconic',
    category: 'Business Website',
    description:
      'A modern corporate website focused on professional presentation and customer conversion.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Technical SEO'],
    keyFeatures: [
      'Executive-grade visual presentation & brand credibility',
      'Clear service positioning & structured value proposition',
      'Conversion-focused enquiry funnels & clear CTAs',
      'Fast page load speeds & clean SEO metadata',
    ],
    caseStudy: {
      overview:
        'Elite Iconic is a modern corporate business website crafted to elevate brand trust, present services clearly and convert prospective clients into direct enquiries.',
      challenge:
        'Many growing businesses lose high-value prospects because their website looks dated, buries what they actually do, or lacks clear pathways to request a proposal.',
      approach: [
        'Clarified the core value proposition and service hierarchy right above the fold.',
        'Designed crisp, minimal page sections with generous whitespace and disciplined typography.',
        'Engineered responsive layouts and fast loading performance with built-in on-page SEO.',
      ],
      solution:
        'A refined corporate web presence that communicates authority immediately and channels visitor attention toward high-intent contact actions.',
      outcome:
        'Delivered a polished, business-first digital flagship built to support sales conversations and organic search visibility.',
    },
  },
  {
    slug: 'toothfix-dental-clinic',
    number: '06',
    name: 'ToothFix Dental Clinic',
    category: 'Healthcare / Local Business',
    description:
      'A modern dental clinic website concept focused on trust, services, location and appointment enquiries.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Local SEO & Schema'],
    keyFeatures: [
      'Patient-friendly treatment & dental service breakdowns',
      'Prominent clinic location, hours & appointment inquiry flow',
      'Local SEO structure & healthcare schema readiness',
      'Calm, trustworthy design optimized for mobile patients',
    ],
    caseStudy: {
      overview:
        'ToothFix Dental Clinic is a healthcare and local business website concept designed to help a dental practice build immediate patient trust, rank in local searches and capture appointment enquiries.',
      challenge:
        'Patients searching for dental care often decide within seconds based on mobile usability, clarity of treatments, clinic trustworthiness and how easy it is to book or call.',
      approach: [
        'Prioritized calm, reassuring visual hierarchy suitable for healthcare visitors.',
        'Structured dental treatments cleanly alongside transparent clinic hours, location and contact actions.',
        'Designed pages around local search intent ("dentist near me", specific dental procedures) with schema readiness.',
      ],
      solution:
        'A clean, patient-first clinic website concept connecting local SEO visibility with effortless appointment enquiries.',
      outcome:
        'Demonstrates how local healthcare practices can turn local search traffic into consistent patient appointments through clarity and trust.',
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsList.find((p) => p.slug === slug);
}

