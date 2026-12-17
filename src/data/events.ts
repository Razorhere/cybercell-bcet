export interface ClubEvent {
  id: string;
  title: string;
  dateLabel: string;
  year: string;
  isoDate?: string;
  status: 'upcoming' | 'past';
  category: 'annual' | 'recruitment' | 'bootcamp' | 'workshop';
  description: string;
  seats: string;
  duration?: string;
  tags: string[];
  highlights: string[];
}

export const EVENTS: ClubEvent[] = [
  {
    id: 'cyberverse-2k27',
    title: 'CYBERVERSE 2K27',
    dateLabel: 'Coming Soon',
    year: '2027',
    status: 'upcoming',
    category: 'annual',
    description: 'Details for the next annual CyberCell event will be announced soon.',
    seats: '200-250 seats',
    tags: ['Annual Event', 'CyberCell'],
    highlights: [
      'Flagship annual technical and cultural festival by CyberCell BCET',
      'Competitive programming, development showcases, quizzes, and community stages',
      'Open registration details and schedule will be published ahead of launch',
    ],
  },
  {
    id: 'coordinator-recruitment-2k26',
    title: 'Co-ordinator Recruitment 2K26',
    dateLabel: 'Sep 27',
    year: '2026',
    isoDate: '27092026',
    status: 'past',
    category: 'recruitment',
    description: 'Recruitment for passionate students to join the CyberCell Club of BCET.',
    seats: '27 seats',
    tags: ['Recruitment', 'Members'],
    highlights: [
      'Selected 27 new student coordinators across CSE, CSE (AI-ML), CSE (DS), IT, and BBA',
      'Evaluated problem-solving mindset, technical curiosity, and event leadership',
    ],
  },
  {
    id: 'web-git-bootcamp-2k26',
    title: 'Web Development & Git/GitHub Bootcamp 2K26',
    dateLabel: 'Aug 18',
    year: '2026',
    isoDate: '18082026',
    status: 'past',
    category: 'bootcamp',
    description: 'A hands-on web development bootcamp for students to build practical skills.',
    seats: '150-200 seats',
    tags: ['Bootcamp', 'Web Development', 'HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Practical foundations in modern HTML, CSS, JavaScript, and responsive web workflows',
      'Hands-on Git branching, pull requests, and GitHub collaborative repository hygiene',
    ],
  },
  {
    id: 'cyberverse-2k26',
    title: 'CYBERVERSE 2K26',
    dateLabel: 'Apr 04',
    year: '2026',
    isoDate: '04042026',
    status: 'past',
    category: 'annual',
    description: 'The Annual event of CyberCell Club of BCET.',
    seats: '200-250 seats',
    tags: ['Competitive Coding', 'Development', 'Dancing', 'Singing', 'Quiz'],
    highlights: [
      'Annual flagship fest combining competitive coding, dev tracks, and tech quiz battles',
      'Cultural performances including singing and dancing alongside campus community showcases',
    ],
  },
  {
    id: 'github-open-source-2k25',
    title: 'Github Open Source Workshop 2K25',
    dateLabel: 'Oct 06',
    year: '2025',
    isoDate: '06102025',
    status: 'past',
    category: 'workshop',
    description:
      'The open source workshop for the community to get their hands on over the github and open source contributions.',
    seats: '200-250 seats',
    duration: '1-2 Days',
    tags: ['Open Source', 'Github', 'Workshop'],
    highlights: [
      'Guided students through their first open-source issues, forks, and pull requests',
      'Covered commit conventions, code reviews, and Hacktoberfest contribution standards',
    ],
  },
  {
    id: 'coordinator-recruitment-2k25',
    title: 'Co-ordinator Recruitment 2K25',
    dateLabel: 'Sep 10',
    year: '2025',
    isoDate: '10092025',
    status: 'past',
    category: 'recruitment',
    description:
      'This is the recruitment event where all the passionate students of BCET are recruited as a member of the CyberCell Club.',
    seats: '20 seats',
    duration: '3-4 Days',
    tags: ['Recruitment', 'Members'],
    highlights: [
      'Multi-day onboarding and assessment track for passionate BCET students',
      'Built the incoming core coordinator and organizer bench for club operations',
    ],
  },
  {
    id: 'web-dev-bootcamp-2k25',
    title: 'Web Development Bootcamp 2K25',
    dateLabel: 'Aug 27',
    year: '2025',
    isoDate: '27082025',
    status: 'past',
    category: 'bootcamp',
    description:
      'This bootcamp is organized for the 2nd Years of BCET to know more about web development and this helps to choose their career domain and add a new skill to their resume.',
    seats: '150-200 seats',
    duration: '5-7 Days',
    tags: ['Bootcamp', 'Web Dev', 'HTML', 'CSS', 'JS'],
    highlights: [
      'Week-long structured training designed specifically for 2nd-year BCET students',
      'Helped participants ship portfolio-ready web projects and explore security engineering paths',
    ],
  },
  {
    id: 'cyberverse-2k25',
    title: 'Cyberverse 2K25',
    dateLabel: 'Feb 20',
    year: '2025',
    isoDate: '20022025',
    status: 'past',
    category: 'annual',
    description: 'The Annual event of CyberCell Club of BCET.',
    seats: '200-250 seats',
    duration: '5-7 Days',
    tags: ['Competitive Coding', 'Development', 'Dancing', 'Singing', 'Quiz'],
    highlights: [
      'Multi-day flagship annual edition bringing together 200+ participants across BCET',
      'Spanned competitive coding, full-stack development, technical quizzes, and stage events',
    ],
  },
];
