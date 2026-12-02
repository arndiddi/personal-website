/**
 * RESUME DATA: powers the resume panel (and the languages on the About desk).
 * Keep it identical to public/Arnav_Diddi_Resume.pdf, minus the phone number.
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
];

export const skills = [
  'Python',
  'SQL',
  'Power BI',
  'Jira/JQL',
  'Tableau',
  'R',
  'Java',
  'HTML/CSS',
  'Claude',
  'Lovable',
  'Microsoft 365',
];

export const languages = ['Conversational proficiency in Telugu', 'Intermediate in Spanish'];

export const certifications = [
  'SQL Essential Training',
  'Microsoft Excel Advanced Formatting',
  'Lean Six Sigma Yellow Belt',
  'Tableau',
];

export const coursework = [
  'Advanced Product Management',
  'Python',
  'MIS',
  'Data Structures',
  'Intro to AI',
  'Business Data Management',
];

export const activities = [
  'Delta Sigma Iota Service Chair',
  'RUDM Logistics Captain',
  'Sangam Junior/Senior Rep',
  'Leadership Fellowship',
];
