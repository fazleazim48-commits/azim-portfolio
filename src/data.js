// Default portfolio data. Editable live from the Admin Portal (stored locally with JSON export).

export const SHOW_TESTIMONIALS = false

export const DEFAULT_PORTFOLIO_DATA = {
  site: {
    initials: 'MFA',
    name: 'Md Fazle Azim',
    role: 'Web Developer · Shopify Specialist',
    location: 'Dhaka, Bangladesh (working with international clients and teams)',
    englishBadge: 'English: Fluent',
    availabilityBadge: 'Open to Shopify & Frontend Roles',
    formspreeEndpoint: 'https://formspree.io/f/REPLACE_FORM_ID',
    cvUrl: '/cv.pdf',
  },
  images: {
    navAvatar: {
      src: '/images/nav-avatar.webp',
      alt: 'Md Fazle Azim — circular profile headshot',
      width: 160,
      height: 160,
    },
    heroPortrait: {
      src: '/images/hero-portrait.webp',
      alt: 'Md Fazle Azim — hero banner portrait',
      width: 800,
      height: 920,
    },
    aboutPortrait: {
      src: '/images/about-portrait.webp',
      alt: 'Md Fazle Azim — studio portrait in About section',
      width: 720,
      height: 880,
    },
  },
  contact: {
    phone: '01618506709',
    phoneHref: 'tel:+8801618506709',
    email: 'fazleazim48@gmail.com',
    emailHref: 'mailto:fazleazim48@gmail.com',
    linkedin: 'https://www.linkedin.com/in/fazle-azim/',
    githubLabel: '[ADD GITHUB LINK]',
    githubHref: '',
  },
  hero: {
    headlineLines: [
      'I build fast, conversion-focused',
      'websites and Shopify stores.',
    ],
    subheadline:
      '1.6 years in a client-facing agency, 300+ projects delivered, a small team led. I turn requirements into clean, performant code and keep clients informed every step.',
    primaryCtaLabel: 'View my work',
    secondaryCtaLabel: "Let's talk",
    stats: [
      {
        value: 300,
        suffix: '+',
        decimals: 0,
        label: 'Projects delivered',
        isNumeric: true,
      },
      {
        value: 1.6,
        suffix: ' yrs',
        decimals: 1,
        label: 'Agency experience',
        isNumeric: true,
      },
      {
        display: 'Team lead',
        label: 'Code & delivery',
        isNumeric: false,
      },
    ],
  },
  marqueeItems: [
    'Shopify',
    'Liquid',
    'Dawn Architecture',
    'Metafields',
    'React.js',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'MongoDB',
    'REST API',
  ],
  jobPillars: [
    {
      code: '01',
      title: 'Shopify & Liquid Engineering',
      focus: 'Primary Specialization',
      summary:
        'Custom Dawn theme architecture, modular Liquid sections/templates, Metafields & Metaobjects, and speed optimization across 300+ client builds.',
    },
    {
      code: '02',
      title: 'Modern Frontend (React)',
      focus: 'Production UI',
      summary:
        'Responsive, accessible, fast interfaces engineered with React.js, Tailwind CSS, JavaScript, and motion that stays lightweight.',
    },
    {
      code: '03',
      title: 'Full-Stack MERN & Auth',
      focus: 'End-to-End Delivery',
      summary:
        'Node.js, Express.js, MongoDB, Firebase Authentication, JWT, and third-party REST API integrations.',
    },
    {
      code: '04',
      title: 'Team Lead & Client Communication',
      focus: 'Agency Readiness',
      summary:
        'Fluent English communication from scoping to handover, task coordination, and code-quality reviews.',
    },
  ],
  skillGroups: [
    {
      group: 'Shopify',
      items: [
        'Liquid',
        'Dawn Theme Architecture',
        'Custom Sections & Templates',
        'Metafields & Metaobjects',
        'Landing Pages',
        'Theme Customization',
        'Page Speed Optimization',
        'Third-Party API & App Integration',
      ],
    },
    {
      group: 'Frontend',
      items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      group: 'Backend',
      items: [
        'Node.js',
        'Express.js',
        'MongoDB',
        'Firebase Authentication',
        'REST API',
        'JWT',
      ],
    },
    {
      group: 'Tools',
      items: ['Git', 'GitHub', 'Vercel', 'Netlify'],
    },
    {
      group: 'Professional',
      items: ['Team Leadership', 'Client Communication', 'Problem Solving'],
    },
  ],
  experience: {
    role: 'Shopify Developer',
    company: 'Softvence (Agency)',
    duration: '1.6 years',
    highlights: [
      'Delivered 300+ Shopify client projects, from custom builds to full theme development',
      'Led a small team, coordinating tasks and reviewing code quality',
      'Built custom Liquid sections, dynamic templates, landing pages on Dawn',
      'Implemented Metafields/Metaobjects for scalable dynamic content',
      'Integrated third-party APIs/apps; optimized page speed for high-converting storefronts',
      'Handled custom development and store management independently, from requirements to delivery',
    ],
  },
  projects: [
    {
      id: 'khamar-bari',
      index: '01',
      category: 'Production Web App · Full-Stack & Admin CMS',
      title: 'Khamar Bari — Integrated Poultry & Fish Farming Platform',
      summary:
        'Production web platform for an integrated poultry and aquaculture farm, featuring structured cultivation workflows, Broiler/Layer & fish feed catalogs, gallery, inquiry system, and authenticated Admin dashboard.',
      role: 'Full-Stack Web Developer',
      stack: ['React', 'Tailwind CSS', 'Vite', 'Authentication', 'Admin CMS', 'Vercel'],
      whatIBuilt: [
        'Architected and deployed a responsive multi-section web application with clean typography and mobile-first UX.',
        'Built dedicated showcases for integrated poultry & fish farming operations and structured feed catalogs.',
        'Implemented Login / Admin authentication flows and contact/inquiry handling.',
      ],
      image: {
        src: '/images/project-khamarbari.webp',
        alt: 'Live screenshot of Khamar Bari integrated poultry and fish farming platform',
        width: 1280,
        height: 800,
      },
      links: [
        { label: 'Live Site', href: 'https://khamarbari-e49d.vercel.app/' },
      ],
    },
  ],
  services: [
    {
      number: '01',
      title: 'Shopify Store Development',
      description:
        'Custom themes, sections, templates, and conversion-oriented landing pages built cleanly on Liquid and Dawn.',
      tags: ['Liquid', 'Dawn', 'Sections & Templates', 'Landing Pages'],
    },
    {
      number: '02',
      title: 'Shopify Customization & Integrations',
      description:
        'Metafields and Metaobjects, third-party apps and APIs, and storefront page-speed optimization.',
      tags: ['Metafields', 'Metaobjects', '3rd-Party APIs', 'Speed'],
    },
    {
      number: '03',
      title: 'Frontend Development',
      description:
        'Responsive, accessible, production interfaces engineered with React, modern JavaScript, and Tailwind CSS.',
      tags: ['React.js', 'Tailwind CSS', 'Accessibility', 'Responsive UI'],
    },
    {
      number: '04',
      title: 'Full-Stack (MERN)',
      description:
        'End-to-end web applications powered by Node.js, Express, MongoDB, Firebase Auth, REST APIs, and JWT.',
      tags: ['Node.js', 'Express', 'MongoDB', 'Firebase / JWT'],
    },
  ],
  process: {
    promise: 'Clear English, honest timelines, no surprises.',
    englishBadge: 'English: Fluent',
    steps: [
      {
        step: '01',
        title: 'Discovery',
        description: 'Clarify goals, scope, and constraints in plain language.',
      },
      {
        step: '02',
        title: 'Plan',
        description: 'Written scope, milestones, realistic timeline.',
      },
      {
        step: '03',
        title: 'Build',
        description: 'Regular progress updates, early previews.',
      },
      {
        step: '04',
        title: 'Review',
        description: 'Feedback rounds, QA, speed and cross-browser checks.',
      },
      {
        step: '05',
        title: 'Handover',
        description: 'Clean code, documentation, post-delivery support.',
      },
    ],
  },
  about: {
    paragraphs: [
      'Web developer with hands-on agency experience delivering 300+ client projects end-to-end. Specialized in Shopify (Liquid, Dawn theme architecture, custom sections and templates, Metafields and Metaobjects, third-party app/API integration, page-speed optimization) with a strong React and MERN foundation.',
      'Comfortable running client communication from requirements to final delivery, coordinating a small team, and reviewing code quality. Mathematics (Honours) graduate: analytical, structured, detail-oriented. English: fluent; currently preparing for IELTS.',
    ],
    education: [
      {
        degree: 'B.Sc. (Honours) Mathematics',
        institution: 'New Model Degree College, National University of Bangladesh',
        result: 'CGPA 3.35',
      },
      {
        degree: 'HSC (Science)',
        institution: 'Ideal College, Dhanmondi',
        result: 'GPA 4.17',
      },
      {
        degree: 'SSC (Science)',
        institution: 'Sonaimuri Model Govt. School',
        result: 'GPA 5.00',
      },
    ],
    courses: [
      'Frontend Development, Programming Hero (Certified)',
      'MERN Stack',
    ],
    languages: ['English (Fluent)', 'Bangla (Native)'],
  },
}

export const NAV_LINKS = [
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const TESTIMONIALS_PLACEHOLDER = [
  {
    id: 'placeholder-1',
    quote:
      '[PLACEHOLDER — Replace with verified client quote before enabling SHOW_TESTIMONIALS]',
    author: '[Client Name]',
    role: '[Role / Store Name]',
  },
]
