// Single source of truth for portfolio copy, links, and media placeholders.
// Search for "REPLACE:" across this file and components to drop in real assets & URLs.

export const SHOW_TESTIMONIALS = false

export const SITE_CONFIG = {
  initials: 'MFA',
  name: 'Md Fazle Azim',
  role: 'Web Developer · Shopify Specialist',
  location: 'Dhaka, Bangladesh (working with international clients and teams)',
  englishBadge: 'English: Fluent',
  // REPLACE: Formspree endpoint (or wire handleSubmit in Contact.jsx to EmailJS)
  formspreeEndpoint: 'https://formspree.io/f/REPLACE_FORM_ID',
  cvUrl: '/cv.pdf',
}

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const IMAGES = {
  // REPLACE: navbar circular profile photo (1:1 ratio, ~40px display, 80x80+ WebP)
  navAvatar: {
    src: '/images/nav-avatar.webp',
    alt: 'Md Fazle Azim — circular profile headshot placeholder',
    width: 80,
    height: 80,
  },
  // REPLACE: portrait, about section (separate photo / crop from navbar)
  aboutPortrait: {
    src: '/images/about-portrait.webp',
    alt: 'Md Fazle Azim — studio portrait placeholder for About section',
    width: 720,
    height: 880,
  },
}

export const CONTACT_INFO = {
  phone: '01618506709',
  phoneHref: 'tel:+8801618506709',
  // REPLACE: real email address
  email: '[EMAIL — replace with real address]',
  emailHref: '',
  linkedin: 'https://www.linkedin.com/in/fazle-azim/',
  // REPLACE: real GitHub profile URL
  githubLabel: '[ADD LINK]',
  githubHref: '',
}

export const HERO_DATA = {
  headlineLines: [
    'I build fast,',
    'conversion-focused',
    'websites and',
    'Shopify stores.',
  ],
  subheadline:
    '1.6 years in a client-facing agency, 300+ projects delivered, a small team led. I turn requirements into clean, performant code and keep clients informed every step.',
  primaryCta: { label: 'View my work', target: '#work' },
  secondaryCta: { label: "Let's talk", target: '#contact' },
  stats: [
    {
      value: 300,
      suffix: '+',
      decimals: 0,
      label: 'projects delivered',
      isNumeric: true,
    },
    {
      value: 1.6,
      suffix: ' yrs',
      decimals: 1,
      label: 'agency experience',
      isNumeric: true,
    },
    {
      display: 'Team lead',
      label: 'experience',
      isNumeric: false,
    },
  ],
}

export const MARQUEE_ITEMS = [
  'Shopify',
  'Liquid',
  'React',
  'Node',
  'Tailwind',
  'Three.js',
  'MongoDB',
]

export const PROJECTS = [
  {
    id: 'shopify-client-work',
    index: '01',
    category: 'Shopify · Agency Delivery',
    title: 'Shopify Client Work (300+ stores)',
    summary:
      'Custom theme builds, sections/templates, landing pages, Metafield-driven content, and speed optimization.',
    role: 'Shopify Developer & Team Lead — Softvence',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    whatIBuilt: [
      'Custom theme builds and tailored Dawn theme architecture.',
      'Reusable Liquid sections, dynamic templates, and conversion-focused landing pages.',
      'Metafield and Metaobject schemas for scalable merchant-editable content.',
      'Third-party app and API integrations plus storefront page-speed optimization.',
    ],
    note: 'Selected client work available on request.',
    // REPLACE: Shopify store screenshot (unique image, never reused)
    image: {
      src: '/images/project-shopify-main.webp',
      alt: 'Browser mockup placeholder representing custom Shopify storefronts built with Liquid and Dawn',
      width: 1200,
      height: 780,
    },
    // REPLACE: individual Shopify storefront screenshots inside modal carousel
    carouselSlides: [
      {
        src: '/images/shopify-slide-1.webp',
        alt: 'Shopify custom Dawn theme storefront mockup placeholder — slide 1',
        caption: 'Custom Dawn Theme & Modular Liquid Sections (Placeholder)',
        width: 1200,
        height: 750,
      },
      {
        src: '/images/shopify-slide-2.webp',
        alt: 'Shopify high-converting landing page mockup placeholder — slide 2',
        caption: 'Conversion-Focused Landing Page & Metafields (Placeholder)',
        width: 1200,
        height: 750,
      },
      {
        src: '/images/shopify-slide-3.webp',
        alt: 'Shopify third-party integration & speed optimization mockup placeholder — slide 3',
        caption: 'Third-Party API Integration & Speed Optimization (Placeholder)',
        width: 1200,
        height: 750,
      },
    ],
    links: [],
  },
  {
    id: 'smart-agriculture-platform',
    index: '02',
    category: 'Team Project · Full-Stack Web App',
    title: 'Smart Agriculture Platform',
    summary:
      'Farming platform with agri-product trading, community forum, and real-time weather.',
    role: 'Frontend & Feature Developer (Team Project)',
    stack: ['React', 'Tailwind', 'Node', 'Express', 'MongoDB', 'Firebase'],
    whatIBuilt: [
      'Built the interactive quiz system for farmers and visitors.',
      'Implemented the community forum page for discussions and knowledge sharing.',
      'Developed multiple responsive UI pages integrated with backend REST endpoints.',
    ],
    // REPLACE: Smart Agriculture Platform screenshot
    image: {
      src: '/images/project-agri.webp',
      alt: 'Smart Agriculture Platform browser mockup placeholder showing trading, community forum, and weather modules',
      width: 1200,
      height: 780,
    },
    links: [
      // REPLACE: live deployment URL
      { label: 'Live URL', href: '', placeholder: '[LIVE URL]' },
      // REPLACE: GitHub repository URL
      { label: 'GitHub', href: '', placeholder: '[GITHUB URL]' },
    ],
  },
  {
    id: 'fitness-tracker-mern',
    index: '03',
    category: 'MERN Stack · Web Application',
    title: 'Fitness Tracker (MERN)',
    summary:
      'Workout and calorie tracking with custom plans, progress analytics, and social features.',
    role: 'Full-Stack Developer',
    stack: ['React', 'Tailwind', 'Node', 'Express', 'MongoDB', 'Firebase'],
    whatIBuilt: [
      'Workout and calorie logging workflows with custom user training plans.',
      'Progress analytics views backed by MongoDB and Express REST APIs.',
      'Social features and Firebase Authentication.',
    ],
    // REPLACE: Fitness Tracker (MERN) screenshot
    image: {
      src: '/images/project-fitness.webp',
      alt: 'Fitness Tracker MERN web application mockup placeholder showing workout and calorie analytics',
      width: 1200,
      height: 780,
    },
    links: [
      // REPLACE: live deployment URL
      { label: 'Live URL', href: '', placeholder: '[LIVE URL]' },
      // REPLACE: GitHub repository URL
      { label: 'GitHub', href: '', placeholder: '[GITHUB URL]' },
    ],
  },
]

export const SERVICES = [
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
]

export const PROCESS_DATA = {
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
}

export const SKILL_GROUPS = [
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
]

export const EXPERIENCE = {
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
}

export const ABOUT_DATA = {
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
}

// REPLACE: real client testimonials when available, then set SHOW_TESTIMONIALS = true above.
export const TESTIMONIALS_PLACEHOLDER = [
  {
    id: 'placeholder-1',
    quote:
      '[PLACEHOLDER — Replace with verified client quote before enabling SHOW_TESTIMONIALS]',
    author: '[Client Name]',
    role: '[Role / Store Name]',
  },
  {
    id: 'placeholder-2',
    quote:
      '[PLACEHOLDER — Replace with verified agency lead quote before enabling SHOW_TESTIMONIALS]',
    author: '[Agency Lead Name]',
    role: '[Agency / Company]',
  },
]
