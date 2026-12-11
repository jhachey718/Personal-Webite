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
  video?: { youtubeId: string; title: string };
  writeup?: Writeup;
}

export const site = {
  name: 'Jacob Hachey',
  role: 'Software Engineer',
  intro:
    '',
  email: 'jhachey718@gmail.com',
  contactNote:
    'Open to software developer or any computer science adjacent roles. Email is the quickest way to reach me.',
  resumeHref: '',
  links: [
    { label: 'GitHub', href: 'https://github.com/jhachey718' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jacobshachey/' },
  ] as LinkItem[],
};

export const about: string[] = [
  'At work, I build part of a real-time display product. Data comes in through back-end messaging, gets pulled from databases and run through calculation logic, then lands on a live map in front of an operator. It has to be correct and it has to stay up, so I write unit tests, take code review seriously, and design for the next engineer who has to maintain it.',
  'I started at ASRC Federal as an intern in January 2024 and joined full time after graduating from Rowan University in May 2025 (B.S. in Computer Science, Cyber Security Defense concentration, 3.985 GPA). Since then I’ve contributed 1,000+ lines of production code across several repositories, mentored new engineers, and received a Certificate of Appreciation from company leadership.',
  'Outside of work I’m usually hiking (Acadia national park was my latest stop), reading, exploring the night sky with my telescope, or tinkering with devices.',
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'C++', 'C', 'Python', 'JavaScript', 'SQL', 'Bash', 'Ada', 'HTML and CSS'] },
  { group: 'Frameworks', items: ['React', 'Qt'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB', 'Neo4j'] },
  { group: 'Platforms', items: ['Linux (RHEL)', 'Unix', 'Windows'] },
  { group: 'Practices', items: ['Object-oriented design', 'Unit testing', 'Agile and Scrum', 'Code review'] },
  { group: 'Security', items: ['Nmap', 'Cryptography', 'Reverse engineering', 'Network analysis'] },
];

export const projects: Project[] = [
{
  title: 'What’s in my Library?',
  summary:
    'A game that plays clips from your own Spotify library and scores your guesses.',
  stack: ['React', 'JavaScript', 'Spotify Web API', 'Netlify Functions'],
  video: { youtubeId: 'TJR1ZvyfgNI', title: 'What’s in my Library Demo?' },
  links: [
    { label: 'Source', href: 'https://github.com/jhachey718/REPO-NAME' },
    { label: 'Live demo', href: 'https://YOUR-DEMO-URL' },
  ],
  writeup: {
    problem:
      'Spotify doesn’t offer a game like this, so I built one on the Web API and Web Playback SDK that uses a person’s own library.',
    approach:
      'OAuth 2.0 login runs through Netlify Functions with state validation and automatic token refresh, so the client secret never reaches the browser. Once logged in, a client can shuffle through their entire library utilizing different game modes. Responses are normalized and cached in localStorage, and Levenshtein-based fuzzy matching accepts near-miss answers.',
    result: '"What’s in my Library?" is currently published for the public through Netlify. I have shared this game with many of my friends and they’ve thoroughly enjoyed it. The app is in Spotify’s development mode, so sign-in is limited to approved users. I added a demo video, and I’d be happy to add you as a tester on request',
    change: 'I would like to get more experience hosting a website and setting up a server.',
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