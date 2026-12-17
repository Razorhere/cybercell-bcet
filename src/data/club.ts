export interface NavLinkItem {
  label: string;
  to: string;
  code: string;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'github' | 'instagram' | 'facebook';
  label: string;
  handle: string;
  url: string;
}

export interface StatMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PillarFeature {
  index: string;
  id: string;
  title: string;
  description: string;
  tag: string;
  icon: 'shield' | 'target' | 'trophy' | 'handshake' | 'book' | 'rocket';
}

export const CLUB_INFO = {
  name: 'CyberCell BCET',
  promptName: 'cybercell_bcet>',
  tagline: 'We make people who secure our future!',
  heroEyebrow: '// bengal college of engineering & technology · durgapur',
  heroDescription:
    'Empowering the next generation of cybersecurity professionals through innovation, hands-on learning, and collaborative excellence.',
  homeMission:
    'To create a vibrant community of cybersecurity enthusiasts who are passionate about protecting digital assets and building secure systems for the future.',
  homeVision:
    'To be the leading technical club that shapes the next generation of cybersecurity professionals through hands-on experience and cutting-edge research.',
  college: 'Bengal College of Engineering and Technology',
  addressLine1: 'Bengal College of Engineering and Technology',
  addressLine2: 'Bidhannagar, Durgapur, West Bengal 713212, India',
  shortAddress: 'Bidhannagar, Durgapur, West Bengal 713212',
  email: 'cybercell.bcet@gmail.com',
  phone: '+91 6297769455',
  phoneHref: 'tel:+916297769455',
  mapsUrl: 'https://maps.google.com/?q=Bengal+College+of+Engineering+and+Technology+Durgapur',
  logoPath: '/images/cybercell-bcet-logo.jpg',
  foundedYear: 2021,
  copyright: '© 2021–2026 CyberCell BCET. All rights reserved.',
  repoCommand: 'git clone https://github.com/CYBERCELL-BCET',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/', code: '00' },
  { label: 'About', to: '/about', code: '01' },
  { label: 'Events', to: '/events', code: '02' },
  { label: 'Team', to: '/team', code: '03' },
  { label: 'Alumni', to: '/alumni', code: '04' },
  { label: 'Contact', to: '/contact', code: '05' },
];

export const HERO_STATS: StatMetric[] = [
  { value: 'Est. 2021', label: 'Founded', detail: 'BCET Durgapur' },
  { value: '50+', label: 'Members', detail: 'Active cohort' },
  { value: '70+', label: 'Events', detail: 'Workshops & CTFs' },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'company/cybercell-bcet',
    url: 'https://www.linkedin.com/company/cybercell-bcet/',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'CYBERCELL-BCET',
    url: 'https://github.com/CYBERCELL-BCET',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@cybercell_bcet',
    url: 'https://www.instagram.com/cybercell_bcet',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'cybercell.bcet',
    url: 'https://www.facebook.com/cybercell.bcet',
  },
];

export const HOME_FEATURES: PillarFeature[] = [
  {
    index: '01',
    id: 'security-research',
    title: 'Security Research',
    description: 'Conducting cutting-edge research in cybersecurity domains',
    tag: 'research',
    icon: 'shield',
  },
  {
    index: '02',
    id: 'skill-development',
    title: 'Skill Development',
    description: 'Workshops and training sessions on latest security tools',
    tag: 'workshops',
    icon: 'target',
  },
  {
    index: '03',
    id: 'ctf-competitions',
    title: 'CTF Competitions',
    description: 'Participating in national and international CTF challenges',
    tag: 'ctf',
    icon: 'trophy',
  },
  {
    index: '04',
    id: 'industry-connect',
    title: 'Industry Connect',
    description: 'Networking with security professionals and industry experts',
    tag: 'network',
    icon: 'handshake',
  },
  {
    index: '05',
    id: 'knowledge-sharing',
    title: 'Knowledge Sharing',
    description: 'Regular seminars and knowledge sharing sessions',
    tag: 'seminars',
    icon: 'book',
  },
  {
    index: '06',
    id: 'innovation-hub',
    title: 'Innovation Hub',
    description: 'Developing innovative security solutions and tools',
    tag: 'tooling',
    icon: 'rocket',
  },
];
