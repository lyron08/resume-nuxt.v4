/**
 * All portfolio content lives here — edit this file to update the site.
 * Personal details (address, phone, age, etc.) are intentionally excluded.
 */

export type IconName =
  | 'server' | 'layers' | 'refresh' | 'book' | 'code' | 'database'
  | 'cpu' | 'shield' | 'users' | 'mail' | 'award' | 'arrow-right'
  | 'copy' | 'check' | 'briefcase' | 'github' | 'linkedin'

export interface Experience {
  company: string
  role: string
  period: string
  category: string
  summary: string
  highlights: { title?: string; text: string }[]
  stack: string[]
}

export const profile = {
  name: 'Lyron Isleden L. Tome',
  shortName: 'Lyron Tome',
  initials: 'LT',
  title: 'Back-end & Full Stack Developer',
  email: 'lyrontome@gmail.com',
  /** Optional: drop a photo in /public (e.g. /photo.jpg) and set the path here. */
  photo: '' as string,
  available: true,
  tagline:
    'I design secure, scalable RESTful APIs with Laravel and bring them to life with Vue.js & Nuxt.js — backed by enterprise experience at Fujitsu and a passion for teaching.',
  typedRoles: [
    'RESTful APIs with Laravel.',
    'interfaces with Vue & Nuxt.',
    'scalable back-end systems.',
    'clean, maintainable code.',
  ],
  /** Add your profile URLs to show social buttons in the Contact section. */
  socials: [
    // { label: 'GitHub', href: 'https://github.com/your-handle', icon: 'github' },
    // { label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle', icon: 'linkedin' },
  ] as { label: string; href: string; icon: IconName }[],
}

export const about = [
  'I\'m a developer who enjoys the parts of software that users never see but always feel — the APIs, data flows, and architecture that make an application fast, secure, and reliable.',
  'My career began in enterprise software as an <strong>Application System Engineer at Fujitsu</strong>, writing, testing, and documenting Java solutions within structured, milestone-driven projects. I then moved into web development as a <strong>Full Stack Developer at Proweaver</strong>, building Vue.js and CodeIgniter applications for clients.',
  'At <strong>Kredo Japan</strong> I taught HTML, CSS, PHP, MySQL, and Laravel from beginner to expert level, and most recently at <strong>Glophics Inc.</strong> I built Laravel APIs powering decoupled Nuxt.js frontends, refactored legacy code into modular classes, and worked closely with QA to ship stable releases.',
]

export const stats = [
  { value: 4, suffix: '', label: 'Years of professional experience' },
  { value: 4, suffix: '', label: 'Companies worked with' },
  { value: 15, suffix: '+', label: 'Technologies & tools' },
  { value: 5, suffix: '', label: 'Roles across dev, teaching & IT' },
]

export const education = {
  degree: 'Bachelor of Science in Information System',
  school: 'Informatics College',
  period: '2015 – 2020',
}

export const expertise: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'server',
    title: 'API & Back-end Development',
    text: 'RESTful APIs and server-side features with Laravel, PHP and CodeIgniter — built for decoupled frontends, robust user workflows and platform security.',
  },
  {
    icon: 'layers',
    title: 'Front-end Integration',
    text: 'Responsive, dynamic interfaces with Vue.js, Nuxt.js and Tailwind CSS that consume APIs cleanly and feel great to use.',
  },
  {
    icon: 'refresh',
    title: 'Refactoring & Maintenance',
    text: 'Turning monolithic legacy code into reusable, modular classes, and diagnosing production issues alongside QA before every release.',
  },
  {
    icon: 'book',
    title: 'Documentation & Mentoring',
    text: 'Clear specs and technical docs from enterprise projects, plus hands-on experience teaching web programming and code review.',
  },
]

export const experience: Experience[] = [
  {
    company: 'Glophics Inc.',
    role: 'Back-end Developer',
    period: 'Sep 2025 – Feb 2026',
    category: 'Back-end Engineering',
    summary:
      'Built and maintained the Laravel API layer behind decoupled Nuxt.js applications, from feature planning through QA-validated release.',
    highlights: [
      { title: 'API & Feature Development', text: 'Built and maintained RESTful APIs with Laravel powering decoupled Nuxt.js frontends, collaborating directly with designers and frontend developers.' },
      { title: 'Technical Planning', text: 'Joined scoping and planning sessions to advise on backend feasibility, then delivered scalable features focused on robust user workflows and platform security.' },
      { title: 'Legacy Refactoring', text: 'Decoupled monolithic functions into reusable, modular classes, improving maintainability and performance.' },
      { title: 'Bug Fixing & QA', text: 'Diagnosed and resolved issues reported by users and CSRs, validating every fix with QA to keep the platform stable.' },
      { title: 'Version Control', text: 'Independently managed source updates and history with Git and AWS CodeCommit.' },
    ],
    stack: ['Laravel', 'PHP', 'REST APIs', 'Nuxt.js', 'Git', 'AWS CodeCommit'],
  },
  {
    company: 'Kredo Japan',
    role: 'I.T Instructor',
    period: 'Aug 2024 – Jun 2025',
    category: 'Education & Mentoring',
    summary:
      'Taught basic to expert-level web programming based on a Japanese curriculum, guiding students from first lines of HTML to full Laravel applications.',
    highlights: [
      { text: 'Delivered interactive lessons on HTML, CSS, PHP, MySQL and Laravel across basic, advanced and expert levels.' },
      { text: 'Facilitated hands-on coding projects and guided students in building complete web applications.' },
      { text: 'Assessed assignments, projects and coding challenges with detailed, actionable feedback.' },
      { text: 'Introduced algorithms, problem-solving techniques and software development methodologies.' },
      { text: 'Integrated modern tools and platforms into instruction and fostered a collaborative, inclusive classroom.' },
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'Mentoring'],
  },
  {
    company: 'Proweaver',
    role: 'Full Stack Developer',
    period: 'Feb 2024 – Jun 2024',
    category: 'Full Stack Development',
    summary:
      'Delivered client web applications end to end — Vue.js and Tailwind on the front, PHP/CodeIgniter and MySQL on the back.',
    highlights: [
      { text: 'Developed dynamic, responsive front-end designs with Vue.js and Tailwind CSS.' },
      { text: 'Designed and maintained secure, scalable server-side functionality in PHP with CodeIgniter 3.' },
      { text: 'Managed and optimized MySQL databases for efficient storage, retrieval and integration.' },
      { text: 'Produced detailed software documentation and technical reports for internal and client use.' },
      { text: 'Coordinated with clients on requirements to deliver high-quality solutions on schedule.' },
    ],
    stack: ['Vue.js', 'Tailwind CSS', 'PHP', 'CodeIgniter 3', 'MySQL'],
  },
  {
    company: 'Fujitsu (WeServe)',
    role: 'Application System Engineer',
    period: 'Apr 2021 – Jul 2023',
    category: 'Enterprise Software',
    summary:
      'Programmed, tested and documented customer solutions in Java within structured enterprise projects.',
    highlights: [
      { text: 'Programmed and tested customer solutions in Java and other languages as projects required.' },
      { text: 'Built solution components from low-level designs using standard methods, tools and applications.' },
      { text: 'Prepared and maintained documentation for code specifications, customer requirements and quality plans.' },
      { text: 'Followed conformance, acceptance and testing processes, working to project plans and milestones.' },
      { text: 'Learned customers\' business processes to help shape the optimal solution.' },
    ],
    stack: ['Java', 'Software Testing', 'Technical Documentation', 'SDLC'],
  },
  {
    company: 'Slamcom Inc.',
    role: 'IT Support (On-the-Job Training)',
    period: 'Sep 2019',
    category: 'IT Infrastructure',
    summary: 'Hands-on IT support covering hardware, software and network administration.',
    highlights: [
      { text: 'Installed and configured hardware, software, networks, printers and scanners.' },
      { text: 'Monitored and maintained computer systems and networks; repaired equipment as needed.' },
      { text: 'Provided company-wide technical support and set up accounts for new users.' },
    ],
    stack: ['Networking', 'Hardware', 'IT Support'],
  },
]

export const skillGroups: { icon: IconName; title: string; skills: string[] }[] = [
  { icon: 'server', title: 'Back-end', skills: ['PHP', 'Laravel', 'CodeIgniter 3', 'Java', 'Spring Boot', 'C#', 'REST APIs'] },
  { icon: 'code', title: 'Front-end', skills: ['JavaScript', 'Vue.js', 'Nuxt.js', 'Inertia.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  { icon: 'database', title: 'Data & Workflow', skills: ['MySQL', 'Git', 'AWS CodeCommit', 'Refactoring', 'QA Collaboration', 'Documentation'] },
  { icon: 'cpu', title: 'IT & Hardware', skills: ['Networking', 'Hardware Repair', 'Software Installation', 'Basic Electronics', 'MS Office'] },
]

/** Core skills shown with the companies where they were used professionally. */
export const coreSkills = ['Laravel', 'PHP', 'Nuxt.js', 'Vue.js', 'MySQL', 'Tailwind CSS', 'Java', 'Git']

export const marquee = [
  'Laravel', 'PHP', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'MySQL', 'Java',
  'Spring Boot', 'C#', 'Inertia.js', 'JavaScript', 'CodeIgniter', 'Git', 'AWS CodeCommit',
]
