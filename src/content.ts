export interface LinkItem {
  label: string;
  href: string;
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