export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  upcoming?: boolean;
}

export interface CoreValue {
  index: string;
  title: string;
  description: string;
  icon: 'target' | 'rocket' | 'handshake' | 'globe';
}

export interface LeadershipPillar {
  title: string;
  description: string;
}

export const ABOUT_COPY = {
  heroTitle: 'Our Story',
  heroSubtitle:
    'From a small group of cybersecurity enthusiasts to a thriving community of digital defenders',
  storyParagraphs: [
    'Founded in 2021 by a small group of passionate BCET students, CyberCell BCET began with a simple mission: to make hands-on cybersecurity education accessible to every learner on campus.',
    'What started as informal study circles and dedicated online CTF practice labs quickly evolved into campus-wide ethical hacking seminars, open-source bootcamps, web engineering tracks, and our flagship annual Cyberverse fest.',
    'Today, CyberCell BCET connects over 50 active student coordinators, organizers, mentors, faculty advisors, and an alumni network across batches 2022 through 2026—continuing to train resilient builders and defenders.',
  ],
  mission:
    'To democratize cybersecurity education and create a vibrant ecosystem where students, regardless of their background, can learn, practice, and excel in the field of digital security.',
  missionPoints: [
    'Bridge the gap between academic learning and industry requirements',
    'Foster innovation in cybersecurity research and development',
  ],
  vision:
    'To be recognized as the best cybersecurity club of BCET, producing world-class security professionals who shape the future of digital safety and privacy.',
  visionGoalsTitle: '2025+ Strategic Goals',
  visionGoals: [
    'Build a supportive community of cybersecurity professionals',
    'Prepare students for successful careers in cybersecurity',
  ],
  leadershipStats: [
    { label: 'Leadership Team', value: '3 Members' },
    { label: 'Social Media Handler Team', value: '3 Members' },
    { label: 'Team Leads', value: '6 Members' },
    { label: 'Active Members', value: '50+ Members' },
  ],
  journeyHighlights: [
    '50+ Members Strong',
    '6+ Years of Excellence',
    '∞ Opportunities Ahead',
  ],
};

export const MILESTONES: Milestone[] = [
  {
    id: 'm-2021-founded',
    date: '2021',
    title: 'Club Founded',
    description: 'Started with 10 passionate students',
  },
  {
    id: 'm-2021-ctf-lab',
    date: '2021',
    title: 'CTF Lab',
    description: 'Established dedicated CTF labs online for research and learning purpose',
  },
  {
    id: 'm-2021-ctf-comp',
    date: '2021',
    title: 'CTF Competition',
    description: 'Organized our first CTF event.',
  },
  {
    id: 'm-2022-seminar',
    date: '2022',
    title: 'First Seminar',
    description: 'Organized our first seminar over topic "Ethical Hacking and SQL Injection"',
  },
  {
    id: 'm-2024-oss',
    date: '2024',
    title: 'Open Source Bootcamp',
    description:
      'Organized open source contribution bootcamp and introduced about the Hacktoberfest event.',
  },
  {
    id: 'm-2025-web',
    date: '2025',
    title: 'Website Launch',
    description: 'Launched our website; made our club presence online',
  },
  {
    id: 'm-2025-cyberverse',
    date: '2025 Feb 20',
    title: 'Cyberverse 2K25',
    description: 'The Annual event of CyberCell Club of BCET.',
  },
  {
    id: 'm-2025-webdev',
    date: '2025 Aug 27',
    title: 'Web Development Bootcamp 2K25',
    description:
      'This bootcamp is organized for the 2nd Years of BCET to know more about web development and this helps to choose their career domain and add a new skill to their resume.',
  },
  {
    id: 'm-2025-recruit',
    date: '2025 Sep 10',
    title: 'Co-ordinator Recruitment 2K25',
    description:
      'This is the recruitment event where all the passionate students of BCET are recruited as a member of the CyberCell Club.',
  },
  {
    id: 'm-2025-github',
    date: '2025 Oct 06',
    title: 'Github Open Source Workshop 2K25',
    description:
      'The open source workshop for the community to get their hands on over the github and open source contributions.',
  },
  {
    id: 'm-2026-cyberverse',
    date: '2026 Apr 04',
    title: 'CYBERVERSE 2K26',
    description: 'The Annual event of CyberCell Club of BCET.',
  },
  {
    id: 'm-2026-webdev',
    date: '2026 Aug 18',
    title: 'Web Development & Git/GitHub Bootcamp 2K26',
    description: 'A hands-on web development bootcamp for students to build practical skills.',
  },
  {
    id: 'm-2026-recruit',
    date: '2026 Sep 27',
    title: 'Co-ordinator Recruitment 2K26',
    description: 'Recruitment for passionate students to join the CyberCell Club of BCET.',
  },
  {
    id: 'm-2027-cyberverse',
    date: '2027 Coming Soon',
    title: 'CYBERVERSE 2K27',
    description: 'Details for the next annual CyberCell event will be announced soon.',
    upcoming: true,
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: 'Excellence',
    description:
      'We hold ourselves to high technical and ethical standards across every workshop, CTF lab, and student initiative.',
    icon: 'target',
  },
  {
    index: '02',
    title: 'Innovation',
    description:
      'We encourage building custom security tools, exploring emerging threat vectors, and shipping practical open-source solutions.',
    icon: 'rocket',
  },
  {
    index: '03',
    title: 'Collaboration',
    description:
      'Defense is a team sport. Peer code reviews, shared writeups, and cross-batch teamwork sit at the center of our culture.',
    icon: 'handshake',
  },
  {
    index: '04',
    title: 'Inclusivity',
    description:
      'Open to students from every academic year and department—no prior security background is required to start learning with us.',
    icon: 'globe',
  },
];

export const LEADERSHIP_PHILOSOPHY: LeadershipPillar[] = [
  {
    title: 'Student-Led Initiative',
    description:
      'Driven by BCET students who design curricula, run bootcamps, coordinate Cyberverse, and keep technical momentum continuous.',
  },
  {
    title: 'Mentorship Culture',
    description:
      'Senior Batch mentors and alumni guide incoming coordinators and organizers from fundamentals through real-world security practice.',
  },
  {
    title: 'Distributed Leadership',
    description:
      'Focused leadership coordinators, dedicated social media handlers, and technical team leads operate with clear ownership and shared accountability.',
  },
];
