export const profile = {
  name: 'Minn Khant Thu',
  role: 'Senior Flutter Developer & Mobile App Engineer',
  location: 'Bangkok, Thailand',
  tagline: 'I build the product surface — and the systems behind it.',
  stack: ['Flutter', 'React', 'Node.js', 'BLE/RFID', 'Railway'],
  links: {
    github: 'https://github.com/MinnKhantThuu',
    linkedin: 'https://www.linkedin.com/in/minn-khant-thu/',
    email: 'mailto:minkhantthu1@ucsy.edu.mm',
    perseus: 'https://download.perseus-tv.app',
  },
} as const;

export type DistrictId =
  | 'identity'
  | 'core'
  | 'broadcast'
  | 'laboratory'
  | 'commerce'
  | 'transit'
  | 'observatory'
  | 'launch';

export type District = {
  id: DistrictId;
  number: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: readonly string[];
  stat: string;
  statLabel: string;
  link?: { label: string; href: string };
};

export const districts: readonly District[] = [
  {
    id: 'identity',
    number: '01',
    eyebrow: 'Arrival beacon',
    title: 'Product surfaces. Production systems.',
    shortTitle: 'Identity',
    description:
      'I build the experience people touch and the systems that make it dependable—from the first tap to the production deploy.',
    tags: ['Flutter', 'React', 'Node.js', 'Product delivery'],
    stat: 'BKK',
    statLabel: 'Bangkok, Thailand',
  },
  {
    id: 'core',
    number: '02',
    eyebrow: 'Central systems core',
    title: 'Simple outside. Deliberate inside.',
    shortTitle: 'Core',
    description:
      'Readable code, clear communication, practical problem solving, and products designed for real users—not just ideal demos.',
    tags: ['Riverpod', 'Bloc', 'REST APIs', 'WebSockets', 'Firebase'],
    stat: '4',
    statLabel: 'Product languages · EN / MM / ZH / TH',
  },
  {
    id: 'broadcast',
    number: '03',
    eyebrow: 'Broadcast tower',
    title: 'PerseusTV+ · one product, multiple surfaces.',
    shortTitle: 'PerseusTV+',
    description:
      'I built the public download experience at download.perseus-tv.app and contribute across a wider streaming ecosystem spanning Flutter, React and TypeScript administration, Node.js services, HLS media delivery, and Railway integrations.',
    tags: ['React + Vite', 'Tailwind CSS', 'Express', 'Railway', 'Flutter + HLS'],
    stat: 'LIVE',
    statLabel: 'Public download experience',
    link: {
      label: 'Visit download.perseus-tv.app',
      href: profile.links.perseus,
    },
  },
  {
    id: 'laboratory',
    number: '04',
    eyebrow: 'Signal laboratory',
    title: 'Where software meets the physical world.',
    shortTitle: 'BLE / RFID',
    description:
      'Mobile workflows that communicate with BLE and RFID hardware, surface inventory signals, and stay useful when devices and networks get unpredictable.',
    tags: ['BLE', 'RFID', 'Kotlin', 'Device integration', 'Offline edges'],
    stat: 'I/O',
    statLabel: 'Hardware-aware mobile engineering',
  },
  {
    id: 'commerce',
    number: '05',
    eyebrow: 'Commerce district',
    title: 'Real workflows, moving in real time.',
    shortTitle: 'Products',
    description:
      'E-commerce, rider and delivery apps, internal admin tools, and multilingual product experiences shaped by releases, performance constraints, and edge cases.',
    tags: ['E-commerce', 'Rider apps', 'Admin tools', 'CI/CD'],
    stat: 'SHIP',
    statLabel: 'From feature brief to release',
  },
  {
    id: 'transit',
    number: '06',
    eyebrow: 'Career transit line',
    title: 'A journey built through production work.',
    shortTitle: 'Journey',
    description:
      'From Flutter delivery at Lastoenjoy, through freelance Flutter and Node.js work, to senior mobile product engineering at Joy Groups International.',
    tags: ['Joy Groups', 'Freelance', 'Lastoenjoy'],
    stat: '2021',
    statLabel: 'Shipping real products since',
  },
  {
    id: 'observatory',
    number: '07',
    eyebrow: 'Learning observatory',
    title: 'Learning never left the build loop.',
    shortTitle: 'Education',
    description:
      'Computing, software engineering, language study, and an Android credential—formal learning developed alongside hands-on product work.',
    tags: ['BSc Computing', 'Software Engineering', 'Meta Android'],
    stat: 'META',
    statLabel: 'Android Developer · Oct 2024',
    link: {
      label: 'View Meta credential',
      href: 'https://www.coursera.org/account/accomplishments/professional-cert/Y58HQNUJE3WX',
    },
  },
  {
    id: 'launch',
    number: '08',
    eyebrow: 'Launch platform',
    title: 'Let’s build something people enjoy using.',
    shortTitle: 'Contact',
    description:
      'Good software should feel simple—even when the system behind it is not. If you are building a mobile product or an API-heavy workflow, let’s talk.',
    tags: ['Start a conversation', 'Bangkok · Remote'],
    stat: 'OPEN',
    statLabel: 'Signal channel ready',
    link: {
      label: 'Connect on LinkedIn',
      href: profile.links.linkedin,
    },
  },
] as const;

export const experience = [
  {
    period: 'Apr 2024 — Present',
    role: 'Senior Flutter Developer',
    company: 'Joy Groups International',
    location: 'Bangkok · Remote',
  },
  {
    period: 'Dec 2021 — Present',
    role: 'Flutter & Node.js Developer',
    company: 'Freelance',
    location: 'Remote',
  },
  {
    period: 'Nov 2022 — Apr 2024',
    role: 'Flutter Developer',
    company: 'Lastoenjoy Co., Ltd.',
    location: 'Mandalay · Remote',
  },
] as const;

export const education = [
  {
    status: 'In progress · Dec 2025 — Dec 2026',
    qualification: 'BSc (Hons), Computing',
    institution: 'University of Greenwich',
  },
  {
    status: 'In progress · Jul 2026 — Present',
    qualification: 'BA, English Literature (British & Commonwealth)',
    institution: 'Chandrakasem Rajabhat University',
  },
  {
    status: 'Studied through Semester 7',
    qualification: 'B.C.Sc. Software Engineering studies',
    institution: 'University of Computer Studies, Yangon',
  },
] as const;
