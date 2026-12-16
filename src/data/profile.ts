export const profile = {
  name: 'Andrew Prawira',
  headline:
    'Senior frontend engineer working in Angular, Vue.js and React.js, with full-stack development in Go.',
  summary: [
    '14+ years of experience in software development, specializing in frontend architecture, enterprise web applications and full-stack engineering.',
    'Over seven of those years were at Paper.id, contributing to core business applications, leading Angular migrations from Angular 5 to Angular 19, and developing reusable UI components and enterprise workflows.',
  ],
  email: 'andrew.prawira.tunggono@gmail.com',
  phone: '+6281286840938',
  linkedin: 'https://www.linkedin.com/in/andrew-prawira-tunggono/',
  github: 'https://github.com/andrewprt',
}

export interface Job {
  title: string
  company: string
  /** Company name for the career timeline. */
  short: string
  color: string
  period: string
  /** Decimal years, used to draw the bar to scale. */
  start: number
  end: number
  points: string[]
  link?: { label: string; href: string }
}

// Where the resume gives only a year, the bar runs from the start of that year.
export const jobs: Job[] = [
  {
    title: 'Full-Stack Engineer',
    company: 'Paper.id (PT. Pakar Digital Global)',
    short: 'Paper.id',
    color: '#ffc24b',
    period: 'Nov 2025 – Nov 2026',
    start: 2025.83,
    end: 2026.9,
    points: [
      'Developed backend services using Golang, ArangoDB and MySQL to support business application requirements.',
      'Designed and implemented REST API integrations connecting user-facing applications with databases and multiple backend services, handling complex business logic and data orchestration.',
      'Implemented WebSocket-based real-time communication to support client-side data downloads.',
      'Designed database schemas and data models for new business requirements and application features.',
      'Developed transaction report generation using Excel and PDF generation tools.',
      'Handled system configuration and data management requests, providing technical solutions to meet business requirements.',
      'Used AI-assisted tools to generate unit tests, improving test coverage by 5%.',
      'Migrated existing dashboards from PrimeNG and Angular Material to the in-house Aurora Design System, using Claude AI to accelerate the refactoring.',
    ],
  },
  {
    title: 'Senior Front-End Engineer',
    company: 'Paper.id (PT. Pakar Digital Global)',
    short: 'Paper.id',
    color: '#ffc24b',
    period: 'Jun 2019 – Nov 2025',
    start: 2019.42,
    end: 2025.83,
    points: [
      'Led multiple Angular upgrades, from Angular 5 to Angular 19, collaborating with a 15-member frontend team to keep the application stable and using Claude AI to accelerate migration and dependency work.',
      'Led the consolidation of two frontend repositories into a unified codebase.',
      'Contributed to and built numerous modules from scratch: registration and login, onboarding and KYC, dashboards, invoicing forms and templates, WebSocket-based upload and download, digital payments, landing pages, workflows, company settings, interactive tutorials, charts and internationalization.',
      'Developed and enhanced reusable UI components for the Aurora Design System.',
      'Reduced code duplication across the repository by 20%, using AI-assisted tools to identify and refactor redundant code.',
      'Mentored and onboarded new engineers, conducted code reviews and worked with cross-functional teams to maintain frontend standards.',
      'Contributed to mobile application development using Ionic 5 and Angular.',
    ],
    link: { label: 'Aurora Design System', href: 'https://aurora.paper.id' },
  },
  {
    title: 'Front-End Engineer',
    company: 'OKHOME (PT. Okhome Mobile Indonesia)',
    short: 'OKHOME',
    color: '#ff9d7e',
    period: 'Aug 2018 – Jan 2019',
    start: 2018.6,
    end: 2019.08,
    points: [
      'Developed the OKHOME website and web pages optimized for Android WebView, including the product catalog, help centre and payment instructions.',
      'Set up an AWS EC2 server for the website and configured SSL to enable HTTPS.',
      'Reported directly to the CEO.',
    ],
  },
  {
    title: 'Developer for Business Intelligence',
    company: 'Indomaret Group (PT. Indomarco Prismatama)',
    short: 'Indomaret',
    color: '#7cc4f2',
    period: 'Mar 2016 – Aug 2018',
    start: 2016.17,
    end: 2018.6,
    points: [
      'Developed seven dashboards for divisions including Merchandising, Marketing and Operations, covering sales, promotional sales, inventory, warehouse stock and product returns.',
      'Designed data models that connected all required data sources.',
      'Developed, monitored and implemented change requests for existing production dashboards.',
      'Worked closely with Business Analysts on software modifications and report development.',
      'Modified existing C# programs for ETL processes and report publishing.',
    ],
  },
  {
    title: 'Java Developer',
    company: 'AGCI (PT. Ace Global Consulting and Integration)',
    short: 'AGCI',
    color: '#bfa8f5',
    period: '2015 – 2016',
    start: 2015,
    end: 2016.17,
    points: [
      'Developed the Indomaret Planogram System.',
      'Managed a team of four developers, each responsible for a separate module, while ensuring overall system integrity.',
      'Wrote test cases and performed unit testing using JUnit.',
    ],
  },
  {
    title: 'Business Analyst',
    company: 'AGCI (PT. Ace Global Consulting and Integration)',
    short: 'AGCI',
    color: '#bfa8f5',
    period: '2013 – 2015',
    start: 2013,
    end: 2015,
    points: [
      'Served as Business Analyst for the Indomaret Planogram System, writing its technical documents.',
      'Conducted weekly requirements and process reviews with users, and translated business needs into technical specifications.',
      'Collaborated with other teams on data exchange between the project and the systems it integrated with.',
    ],
  },
  {
    title: 'Java Developer',
    company: 'AdIns (PT. Adicipta Inovasi Teknologi)',
    short: 'AdIns',
    color: '#7fd6a4',
    period: '2012 – 2013',
    start: 2012,
    end: 2013,
    points: [
      'Completed three months of intensive training in Java, J2EE with Struts, Enterprise JavaBeans and computer networking.',
      'Handled change requests for projects involving Mandiri Bank and Permata Bank.',
      "Contributed to the development of AdIns' data reporting product.",
    ],
  },
]

export const skills = [
  { area: 'Frontend', items: ['Angular', 'Vue.js', 'React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SASS'] },
  { area: 'Backend', items: ['Go (Golang)', 'Java', 'Spring Boot', 'REST APIs', 'WebSocket'] },
  { area: 'Database', items: ['ArangoDB', 'MySQL', 'PostgreSQL', 'Oracle'] },
  { area: 'Mobile', items: ['Ionic'] },
  { area: 'AI-assisted', items: ['Claude', 'Cline'] },
  { area: 'Tools and practices', items: ['Git', 'SonarQube', 'Unit testing'] },
]

export const education = {
  degree: 'Information Technology',
  school: 'Bina Nusantara University',
  period: '2008 – 2012',
  details: 'Specialized in Database Technology. GPA 3.45/4.00.',
}
