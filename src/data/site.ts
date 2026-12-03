/**
 * SITE WIDE INFO: name, links, status line, welcome card, footer line and
 * meta descriptions. Visible text uses no hyphens or dashes.
 */

export const site = {
  name: 'Arnav Diddi',
  /** Used in browser tabs, search results and link previews. */
  title: 'Arnav Diddi · Aspiring Product Manager',
  description:
    'Arnav Diddi is a Technical Product Management M.S. student at Northeastern recruiting for Summer 2027 PM internships. Explore his projects, resume, and writing.',

  email: 'arndiddi@gmail.com',
  location: 'Boston, MA',
  hometown: 'Belle Mead, NJ',
  linkedin: 'https://www.linkedin.com/in/arnavdiddi',
  github: 'https://github.com/arndiddi',
  /** File in /public. Replace it (same name) to update the downloadable resume. */
  resumePdf: '/Arnav_Diddi_Resume.pdf',

  /** The status line under the welcome card and on the resume. */
  status: 'Seeking Summer 2027 PM internships',
};

/** Top bar links, in order. */
export const nav = [
  { label: 'Resume', href: '/resume' },
  { label: 'About me', href: '/about' },
  { label: 'Projects', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

/** The small card on `/` (first visit). */
export const welcome = {
  title: "Hi, I'm Arnav.",
  body: "I'm a Technical Product Management M.S. student at Northeastern who loves learning how products work and why people use them. That curiosity drives me to build my own, and I focus on making applications that genuinely help people.",
};

/** One line footer at the bottom of panels and in Traditional view mode. */
export const footerLine =
  "Aspiring product manager recruiting for Summer 2027 PM internships. Always happy to talk product, AI, or whatever you're building.";

/** Meta descriptions per route. */
export const meta = {
  about:
    'About Arnav Diddi: Technical Product Management M.S. student at Northeastern, Rutgers Computer Science and BAIT graduate, and aspiring product manager.',
  portfolio:
    'Product case studies by Arnav Diddi: BiteBrief, SatisTractory, Unrequited, Pending, and two Claude skills, plus product teardowns.',
  resume:
    'Resume of Arnav Diddi: education at Northeastern and Rutgers, work at Johnson & Johnson, projects, leadership, and skills.',
  blog: 'Writing by Arnav Diddi on product management, AI, and the products he builds.',
  contact:
    'Get in touch with Arnav Diddi about Summer 2027 product management internships, a product, or ideas worth swapping.',
};
