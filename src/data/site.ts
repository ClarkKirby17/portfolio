// Everything written on the site lives here. Change the words, save, done.

/** Shows "To add" notes where words or pictures are missing. Set to false before you share the site: missing parts then hide themselves. */
export const showMissing = false;

export const me = {
  name: 'Clark Kirby Normor',
  role: 'System developer and final-year IT student. I build AR, web and mobile apps.',
  about: 'I’m in my final year of IT at Our Lady of Fatima University. Most of what I know came from building apps for school, my capstone and a hackathon. I work on the whole app, from the database to the interface, and AR is the part I enjoy most.',
  email: 'clarkkirbynormor2005@gmail.com',
  github: 'https://github.com/ClarkKirby17',
  linkedin: 'https://www.linkedin.com/in/clark-kirby-normor-588979393/',
  /** Put the PDF in the public folder and write '/resume.pdf' here. The download buttons stay hidden until then. */
  resumePdf: '',
};

export const facts: { icon: 'cap' | 'medal' | 'flag'; text: string }[] = [
  { icon: 'cap', text: 'Final-year IT student' },
  { icon: 'medal', text: 'Two awards at the CCS Research Exhibit 2026' },
  { icon: 'flag', text: 'Third Runner-Up at HealthForge 2026' },
];

export const skills: { icon: 'ar' | 'web' | 'mobile'; name: string; text: string }[] = [
  { icon: 'ar', name: 'AR apps', text: 'Unity apps that show 3D models on printed pages and cards.' },
  { icon: 'web', name: 'Web systems', text: 'Websites with accounts, user roles and a database.' },
  { icon: 'mobile', name: 'Mobile apps', text: 'Android apps that work offline.' },
];

export const path: { what: string; where: string; when: string; more?: string }[] = [
  { what: 'BS Information Technology', where: 'Our Lady of Fatima University', when: '2023 to now' },
  { what: 'Data encoder', where: 'BNB Car Rental', when: 'Jan 2022 to June 2023', more: 'Kept customer and vehicle rental records accurate, organized the digital files so they were quicker to find, and helped with daily office work.' },
];

/** Names need a matching logo in src/data/logos.ts. A name without one shows as text. */
export const tools = ['Unity', 'C#', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Flutter', 'Capacitor', 'PHP', 'Python', 'PostgreSQL', 'MySQL', 'Firebase', 'Supabase', 'Figma', 'Git'];

export const resumeSkills = [
  { name: 'Languages', list: 'JavaScript, TypeScript, PHP, Python, C#, Lua' },
  { name: 'Front end', list: 'React, HTML, CSS, Tailwind CSS' },
  { name: 'Data', list: 'PostgreSQL, MySQL, Firebase' },
  { name: 'Apps and tools', list: 'Unity, Flutter, Git, GitHub, Figma' },
];

/** `photo` is a file in src/assets/awards/. Without one, `big` is shown in large type. */
export const awards: { name: string; from: string; text: string; photo?: string; alt?: string; big?: string }[] = [
  { name: 'Best in IT Capstone', from: 'CCS Research Exhibit 2026', text: 'For AR Philippine History, the app that teaches Grade 5 and 6 pupils with 3D heroes. Awarded to our team of four on December 10, 2026.', photo: 'best-in-it-capstone.webp', alt: 'Certificate for Best in IT Capstone Category, with a gold first place medal' },
  { name: 'Best in Augmented Reality', from: 'CCS Research Exhibit 2026', text: 'A second award for the same app at the same exhibit, this time for its AR.', photo: 'best-in-augmented-reality.webp', alt: 'Certificate for Best in Augmented Reality' },
  { name: 'Third Runner-Up', from: 'HealthForge 2026, PHOENIX Hub', text: 'For Team Agila’s entry in the PHOENIX Hub Healthcare Innovation Challenge, held by OLFU’s research center with DOST–PCHRD on July 14, 2026.', photo: 'healthforge-third-runner-up.webp', alt: 'Certificate of Recognition for Third Runner-Up at HealthForge 2026, awarded to Clark Kirby D. Normor' },
  { name: 'IT Specialist, twice', from: 'Certiport', text: 'Certified in Python and in Networking.', big: 'ITS' },
];
