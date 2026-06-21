// Central site config. Keep copy + audience definitions here so pages stay DRY.

export const SITE_TITLE = 'The Big A## Calendar — Owner’s Guide';
export const SITE_TAGLINE = 'How to actually use your Big A## Calendar to build a more time-rich life.';
export const SITE_DESCRIPTION =
  'The independent, free getting-started guide for Big A## Calendar owners: the complete 1-6-4 system (Misogi, mini-adventures, winning habits) and how to run your whole year on one wall.';

// One entry per hub. Order = nav + homepage order.
export interface Audience {
  slug: string;
  label: string;     // full label
  nav: string;       // short nav label
  emoji: string;
  blurb: string;     // one-line card blurb
  intro: string;     // hub intro paragraph
  methodLine: string;// how the 1-6-4 method adapts for this audience
}

export const AUDIENCES: Audience[] = [
  {
    slug: 'families',
    label: 'Families',
    nav: 'Families',
    emoji: '\u{1F3E0}',
    blurb: 'Run a busy household on one shared wall calendar.',
    intro:
      'One calendar on the kitchen wall that the whole family can see turns a chaotic week into a shared plan. Here is how to set yours up so everyone knows what’s happening — and the fun stuff gets on the wall before work fills the gaps.',
    methodLine:
      'For a family, the Misogi is a year-defining adventure you do together, the six mini-adventures are your every-other-month outings, and the four winning habits are small routines the household builds one quarter at a time.',
  },
  {
    slug: 'personal',
    label: 'Personal goal-setters',
    nav: 'Personal',
    emoji: '\u{1F3AF}',
    blurb: 'Play offense with your year — the core 1-6-4 system.',
    intro:
      'This is the original Jesse Itzler play: stop letting the calendar happen to you and design the year on purpose. One year-defining challenge, six mini-adventures, four habits — all visible on one wall.',
    methodLine:
      'This is the 1-6-4 method in its purest form: 1 Misogi, 6 mini-adventures (Kevin’s Rule), and 4 winning habits added one per quarter.',
  },
  {
    slug: 'coaches',
    label: 'Coaches',
    nav: 'Coaches',
    emoji: '\u{1F9E9}',
    blurb: 'Use a year-at-a-glance wall calendar with your clients.',
    intro:
      'A wall calendar is a coaching tool: it makes a client’s year visible, holds them accountable between sessions, and turns vague goals into dated commitments. Here is how coaches put it to work.',
    methodLine:
      'For coaches, the Misogi becomes the client’s flagship goal, the mini-adventures keep them out of a rut, and the four winning habits are the between-session reps you track together.',
  },
  {
    slug: 'teachers',
    label: 'Teachers',
    nav: 'Teachers',
    emoji: '\u{1F4DA}',
    blurb: 'Plan the school year on one wall the class can see.',
    intro:
      'The school year has its own rhythm — terms, breaks, exams, projects. A year-at-a-glance wall calendar gives a classroom a shared map of where the year is going. Here is how teachers set it up.',
    methodLine:
      'In a classroom, the “rocks” go in first — the school calendar’s fixed dates — then the Misogi becomes a class-wide goal, and the winning habits become daily classroom routines.',
  },
  {
    slug: 'kids',
    label: 'Kids',
    nav: 'Kids',
    emoji: '\u{1FA90}',
    blurb: 'Make planning fun — big goals and habits that stick.',
    intro:
      'Kids can plan too — they just need it to be visual and fun. A wall calendar they can put stickers on teaches goal-setting and habit-building without it feeling like homework.',
    methodLine:
      'For kids, the Misogi is one big fun goal for the year, the mini-adventures are things to look forward to, and the winning habits are small daily wins they get to check off.',
  },
];

export const getAudience = (slug: string) => AUDIENCES.find((a) => a.slug === slug);
