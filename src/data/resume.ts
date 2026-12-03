/**
 * RESUME DATA: powers the resume panel (and the languages on the About desk).
 * Built from public/Arnav_Diddi_Resume.pdf (minus the phone number), plus the older roles,
 * longer activity entries, and certifications from LinkedIn that don't fit on the one page PDF.
 * Visible text uses no hyphens or dashes; write date ranges as "Aug 2025 to Dec 2025".
 */

export type Entry = {
  org: string;
  role: string;
  location: string;
  dates: string;
  /** Optional one line context shown after the role. */
  note?: string;
  bullets: string[];
};

export type Project = {
  name: string;
  /** Matches the file name in src/content/projects (the case study URL). */
  slug: string;
  stack: string;
  dates: string;
  bullets: string[];
};

export const education = [
  {
    school: 'Northeastern University',
    degree: 'Master of Science in Product Management',
    detail: 'Concentration in Technical Product Management',
    location: 'Boston, Massachusetts',
    dates: 'Expected May 2028',
    highlights: [] as string[],
  },
  {
    school: 'Rutgers University',
    degree: 'Bachelor of Science in Business Analytics and Information Technology (BAIT)',
    detail: 'Second Major in Computer Science',
    location: 'New Brunswick, New Jersey',
    dates: 'Sep 2022 to May 2026',
    highlights: ['GPA: 3.758/4.00 · Magna Cum Laude · Dean’s List (2022 to 2026)'],
  },
];

export const work: Entry[] = [
  {
    org: 'Johnson & Johnson, Innovative Medicine',
    role: 'Project Management Office Analyst',
    note: 'Infoville Inc Contractor',
    location: 'Titusville, New Jersey',
    dates: 'Aug 2025 to Dec 2025',
    bullets: [
      'Delivered Power BI dashboards that provided leadership with actionable insights into SIT (System Integration Testing) team performance, improving go live readiness by 20% and enabling data driven prioritization.',
      'Led adoption of a Generative AI test script automation tool by gathering user feedback, aligning with stakeholder needs, and coordinating cross functionally with multiple teams, increasing usage by 25%.',
      'Oversaw AI tool enhancements by coordinating with SIT and Dev teams while managing 50+ business user stories using agile methodology & Jira Query Language (JQL), reducing test script creation time by 40% and streamlining workflows.',
    ],
  },
  {
    org: 'ZoomKidz',
    role: 'Chief Operating Officer',
    location: 'Belle Mead, New Jersey',
    dates: 'May 2021 to Mar 2022',
    bullets: [
      'Directed operations across 4+ departments, prioritizing initiatives through executive feedback and ensuring 100% of major events launched on schedule.',
      'Expanded organizational reach by building 20+ external partnerships and co hosting events, driving stronger student and volunteer engagement, higher attendance, and deeper community impact.',
    ],
  },
  {
    org: 'ZoomKidz',
    role: 'Tech Officer',
    location: 'Belle Mead, New Jersey',
    dates: 'Apr 2020 to May 2021',
    bullets: [
      'Built the organization’s website from scratch and owned every change to it afterward.',
      'Worked directly with the CEO and COO on the site’s layout and information architecture, combining web design and coding.',
    ],
  },
  {
    org: 'Infoville, Inc.',
    role: 'Technology & Operations Intern',
    location: 'Belle Mead, New Jersey',
    dates: 'Jun 2020 to Jul 2021',
    bullets: [
      'Streamlined office filing processes by digitizing records, cutting retrieval time by 20% and increasing overall team efficiency.',
      'Coordinated with consultants to deliver website updates, enhancing functionality and boosting partner engagement by 15%.',
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'BiteBrief',
    slug: 'bitebrief',
    stack: 'Lovable (React, TypeScript), Claude, Open Food Facts API',
    dates: 'Nov 2026 to Present',
    bullets: [
      'Launch a consumer web app that explains packaged food nutrition and ingredients in plain English, targeting a 30% reduction in the time shoppers spend comparing products.',
      'Scope the MVP around side by side product comparison and exclude scores, grades, and health claims to build user trust, using visitor analytics to guide feature prioritization.',
    ],
  },
  {
    name: 'SatisTractory',
    slug: 'satistractory',
    stack: 'Lovable (React, TypeScript), CDC PLACES Data',
    dates: 'Nov 2026',
    bullets: [
      'Won 1st place at the Lovable Hackathon x Startup Trek with a team of 6, building a web app that turns CDC data for 79,000+ census tracts into plain language neighborhood health reports.',
      'Proposed and shipped the “Explore an area” feature, letting planners rank every census tract in a county on any of 19 health measures with confidence ranges, so outreach targets the highest need areas.',
    ],
  },
];

export const leadership: Entry[] = [
  {
    org: 'Rutgers University Business For Youth',
    role: 'Mentor',
    location: 'New Brunswick, New Jersey',
    dates: 'Dec 2023 to May 2024',
    bullets: [
      'Guided 60+ high school students via counseling & workshops, strengthening career readiness and academic confidence.',
      'Organized interactive business presentations with fellow mentors, improving overall program involvement by 15%.',
    ],
  },
  {
    org: 'Peer Leadership Mentors',
    role: 'Leadership Mentor',
    location: 'New Brunswick, New Jersey',
    dates: 'Feb 2024 to May 2024',
    bullets: [
      'Mentored 5 first year students by strengthening leadership & communication skills to support transition into college.',
      'Presented workshops on servant leadership and ethics, earning 90% positive feedback on content relevance and impact.',
    ],
  },
  {
    org: 'Delta Sigma Iota Fraternity, Inc.',
    role: 'Service Chair',
    location: 'New Brunswick, New Jersey',
    dates: 'Jan 2024 to May 2024',
    bullets: [
      'Organized and led community service initiatives, coordinating volunteer efforts across 40+ members.',
      'Partnered with local organizations and charities on philanthropic events, raising hundreds of dollars in donations and contributing 200+ volunteer hours through food drives and environmental clean ups.',
    ],
  },
  {
    org: 'Rutgers University Dance Marathon (RUDM)',
    role: 'Event Logistics Captain',
    location: 'New Brunswick, New Jersey',
    dates: 'Oct 2023 to May 2024',
    bullets: [
      'Worked with the Central Planning Team to plan and run New Jersey’s largest student run philanthropic event, owning event logistics and fundraising initiatives.',
      'Supported the Embrace Kids Foundation and the children and families it serves.',
    ],
  },
  {
    org: 'SANGAM',
    role: 'Class Representative (Junior and Senior Rep)',
    location: 'New Brunswick, New Jersey',
    dates: 'Oct 2024 to May 2026',
    bullets: [
      'Served on the executive board as the liaison between the Class of 2026 and Rutgers’ South Indian cultural organization, advocating for member interests.',
      'Planned and ran events tailored to the Class of 2026 and kept general members informed of initiatives and opportunities.',
    ],
  },
  {
    org: 'First Year Leadership Fellowship',
    role: 'Student Fellow',
    location: 'New Brunswick, New Jersey',
    dates: 'Feb 2023 to May 2023',
    bullets: [
      'Completed team projects with an emphasis on clear communication, collaboration, and ethical decision making.',
      'Explored and shared leadership styles with peers, and sharpened priority management by aligning daily work with bigger picture goals.',
    ],
  },
];

export const skills = [
  'Agile Methodology',
  'Data Analysis',
  'AI Fluency',
  'Rapid Prototyping',
  'User Research',
  'Python',
  'SQL',
  'Power BI',
  'Jira/JQL',
  'R',
  'Java',
  'HTML/CSS',
  'Claude',
  'Lovable',
  'Microsoft 365',
];

export const languages = ['Conversational proficiency in Telugu', 'Intermediate in Spanish'];

/** From LinkedIn. Leave issuer or date empty when LinkedIn doesn't list one. */
export const certifications = [
  { name: 'Financial Basics Everyone Should Know', issuer: 'LinkedIn Learning', date: 'May 2026' },
  { name: 'SQL Essential Training', issuer: 'LinkedIn Learning', date: 'Jul 2025' },
  { name: 'Learning SQL Programming', issuer: 'LinkedIn Learning', date: 'Jan 2025' },
  { name: 'Excel 2016: Advanced Formatting Techniques', issuer: 'LinkedIn Learning', date: 'Nov 2023' },
  { name: 'Lean Six Sigma Yellow Belt', issuer: '', date: '' },
];

export const coursework = [
  'Advanced Product Management',
  'Python',
  'MIS',
  'Data Structures',
  'Intro to AI',
  'Business Data Management',
];
