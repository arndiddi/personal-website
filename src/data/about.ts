/**
 * ABOUT COPY: the room on /about. The desk opens the bio, the bookshelf opens
 * "How I think about product". Interest boxes live in src/content/interests;
 * `interestObject` says which room object (in src/data/world.ts) opens each one.
 * Bio paragraphs are HTML so names can link to their case studies.
 * Visible text uses no hyphens or dashes.
 */
import { languages } from './resume';
import { site } from './site';

export const bio = [
  'I’m a first year master’s student in Technical Product Management at Northeastern University. I want to become a product manager who builds consumer products with AI, where I can see my work come to life and make a real difference in people’s everyday lives.',
  'At Rutgers, I double majored in Computer Science and Business Analytics and Information Technology and graduated Magna Cum Laude. That mix lets me work on both sides of a product: I can write the query, and I can explain why the answer matters.',
  'In my past professional work, I helped roll out a generative AI testing tool and learned that adoption is a product problem, not just a technical one. It showed me how much of product work is listening, prioritizing, and bringing people together.',
  'I love learning about new products and how they work, and that curiosity keeps pushing me to build my own. So far that includes <a href="/portfolio/bitebrief">BiteBrief</a>, <a href="/portfolio/unrequited">Unrequited</a>, <a href="/portfolio/pending">Pending</a>, and two Claude skills that replace paywalled apps. Whatever I build, I want it to genuinely help the people who use it.',
  'Outside of work, I’m a pretty social person. You’ll usually find me at the gym, on a basketball court, or out with friends on the weekend, saying yes to something random and spontaneous.',
  'I’m always open to connecting, whether it’s about roles, opportunities, or just trading ideas. <a href="/contact">Say hello</a>.',
];

export const facts = [
  { label: 'Studying', value: 'M.S. Product Management (Technical PM), Northeastern, expected May 2028' },
  { label: 'Undergrad', value: 'B.S. BAIT and Computer Science, Rutgers, Magna Cum Laude' },
  { label: 'Looking for', value: 'Summer 2027 PM internships' },
  { label: 'Languages', value: languages.join(' · ') },
  { label: 'Based in', value: `${site.location}, from ${site.hometown}` },
];

export const principles = [
  {
    title: 'Own it end to end',
    body: 'I want to understand a product inside and out: who uses it, where it breaks, and what “better” would actually look like. Then I want to be the one rallying people to fix it.',
  },
  {
    title: 'Adoption is the product',
    body: 'In my past work, the AI tool already worked. Getting teams to use it meant listening to feedback, aligning stakeholders, and changing the rollout. That work is what grew usage by 25%.',
  },
  {
    title: 'Pick the metric first',
    body: 'Before I build, I try to write down how I’ll know it worked. On BiteBrief, the riskiest assumption was whether people would read a highlighted number as “better”, so that was the first thing I tested with users.',
  },
];

/** Which room object opens each interest box (ids from `room` in src/data/world.ts). */
export const interestObject: Record<string, string> = {
  weightlifting: 'gym-bag',
  basketball: 'basketball',
  skiing: 'skis',
  media: 'tv',
  anime: 'tv',
};
