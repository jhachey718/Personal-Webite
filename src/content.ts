export interface LinkItem {
  label: string;
  href: string;
}

export interface Writeup {
  problem: string;
  approach: string;
  result: string;
  change: string;
}

export interface Project {
  title: string;
  summary: string;
  stack: string[];
  links: LinkItem[];
  writeup?: Writeup;
}

export const site = {
  name: 'Jacob Hachey',
  role: 'Software Engineer',
  intro:
    '',
  email: 'jhachey718@gmail.com',
  contactNote:
    'Open to software developer roles. Email is the quickest way to reach me.',
  resumeHref: '',
  links: [
    { label: 'GitHub', href: 'https://github.com/jhachey718' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jacobshachey/' },
  ] as LinkItem[],
};

export const about: string[] = [
  'a couple short paragraphs about me and what I stand for.'
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'C++', 'TypeScript'] },
  { group: 'Front end', items: ['React', 'HTML and CSS'] },
  { group: 'Tools', items: ['Linux', 'Git'] },
];

export const projects: Project[] = [
  {
    title: 'Project 1',
    summary:
      'Test',
    stack: ['TypeScript', 'React'],
    links: [
      { label: 'Source', href: '' },
      { label: 'Live demo', href: '' },
    ],
    writeup: {
      problem: 'Test',
      approach:
        'Test',
      result:
        'Test',
      change: 'Test',
    },
  },
  {
    title: 'Project 2',
    summary: 'Test',
    stack: ['Java'],
    links: [
      { label: 'Source', href: '' },
    ],
  },
];