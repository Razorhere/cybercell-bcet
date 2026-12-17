export interface MemberEntry {
  name: string;
  role?: string;
  department: string;
  image?: string;
  imagePosition?: string;
  imageScale?: number;
  badge?: string;
}

export const FOUNDERS: MemberEntry[] = [
  { name: 'Hrithik Kumar', role: 'Founder, CyberCell', department: 'Batch 2022 · B.Tech' },
  { name: 'Vatsal Vinit', role: 'Co-Founder, CyberCell', department: 'Batch 2023 · B.Tech' },
];

export const FACULTIES: MemberEntry[] = [
  { name: 'Mr. Sk Abdul Rahim', role: 'President (CyberCell)', department: 'Faculty Leadership' },
  { name: 'Dr. Santanu Modak', role: 'Vice-President (CyberCell)', department: 'Faculty Leadership' },
  {
    name: 'Mr. Swarup Kr. Hazra Choudhury',
    role: 'Coordinator (CyberCell)',
    department: 'Faculty Leadership',
  },
];

export const LEADERSHIP_TEAM: MemberEntry[] = [
  {
    name: 'Samrat Samanta',
    role: 'Student Chief Coordinator',
    department: 'Final Yr. CSE',
    image: '/images/team/samrat-samanta.jpg',
    imagePosition: '50% 24%',
    badge: 'SCO',
  },
  {
    name: 'Satyam Utsav',
    role: 'Joint Student Chief Coordinator',
    department: 'Final Yr. CSE',
    image: '/images/team/satyam-utsav.jpeg',
    imagePosition: '53% 31%',
    imageScale: 1.75,
    badge: 'J-SCO',
  },
  {
    name: 'Khushi Singh',
    role: 'Joint Student Chief Coordinator',
    department: 'Final Yr. CSE',
    image: '/images/team/khushi-singh.jpeg',
    imagePosition: '52% 23%',
    badge: 'J-SCO',
  },
];

export const SOCIAL_MEDIA_HANDLERS: MemberEntry[] = [
  {
    name: 'Suman Kumari',
    role: 'LinkedIn Handler',
    department: 'Final Yr. CSE',
    image: '/images/team/suman-kumari.jpg',
    imagePosition: '43% 25%',
    imageScale: 1.25,
    badge: 'LinkedIn',
  },
  {
    name: 'Utsav Kishore Ojha',
    role: 'Instagram Handler',
    department: 'Final Yr. CSE',
    image: '/images/team/utsav-kishore-ojha.jpeg',
    imagePosition: '52% 23%',
    badge: 'Instagram',
  },
  {
    name: 'Sameer Kumar',
    role: 'Facebook Handler',
    department: 'Final Yr. CSE',
    image: '/images/team/sameer-kumar.jpeg',
    imagePosition: '50% 23%',
    badge: 'Facebook',
  },
];

export const BATCH_2027_MENTORS: MemberEntry[] = [
  { name: 'Aarfa Fatima', department: 'B.Tech CSE (AI-ML)' },
  { name: 'Aditya Kumar Singh', department: 'B.Tech CSE' },
  { name: 'Khushi Singh', department: 'B.Tech CSE' },
  { name: 'Nandini Kumari', department: 'B.Tech CSE' },
  { name: 'Priyanka Singh', department: 'B.Tech IT' },
  { name: 'Ranajit Gupta', department: 'B.Tech IT' },
  { name: 'Ritesh Vishwakarma', department: 'B.Tech IT' },
  { name: 'Sameer kumar', department: 'B.Tech CSE' },
  { name: 'Samrat Samanta', department: 'B.Tech CSE' },
  { name: 'Satyam Utsav', department: 'B.Tech CSE' },
  { name: 'Shovan Aagrwal', department: 'B.Tech CSE' },
  { name: 'Shruti Jha', department: 'B.Tech IT' },
  { name: 'Utsav Kishore Ojha', department: 'B.Tech CSE' },
  { name: 'Suman Kumari', department: 'B.Tech CSE' },
];

export const ORGANIZERS: MemberEntry[] = [
  { name: 'Krish Harry', department: 'B.Tech CSE' },
  { name: 'Priyanshu Shahi', department: 'B.Tech CSE' },
  { name: 'Riya Kumari', department: 'B.Tech CSE' },
  { name: 'Ritika kumari', department: 'B.Tech CSE' },
  { name: 'Prity Bhagat', department: 'BCA' },
  { name: 'Aniruddha Mukherjee', department: 'B.Tech CSE' },
  { name: 'Abhinav Anand', department: 'B.Tech CSE' },
  { name: 'Deep Manna', department: 'B.Tech CSE' },
  { name: 'Seaddha Dutta', department: 'BBA' },
  { name: 'Agniv Shee', department: 'B.Tech CSE (AI-ML)' },
  { name: 'Kushagra Kumar', department: 'B.Tech CSE' },
  { name: 'Shyamapada Dhan', department: 'B.Tech CSE' },
];

export const COORDINATORS: MemberEntry[] = [
  { name: 'Aaska Kumari', department: 'B.Tech CSE (AI-ML)' },
  { name: 'Akshara Krishna', department: 'B.Tech CSE' },
  { name: 'Aman sinha', department: 'B.Tech CSE' },
  { name: 'Anirban Nayak', department: 'B.Tech CSE' },
  { name: 'Ankit Kumar choudhary', department: 'B.Tech CSE' },
  { name: 'Anushka Bairagya', department: 'B.Tech CSE (DS)' },
  { name: 'Arpita sutradhar', department: 'B.Tech CSE' },
  { name: 'Avinash Kumar', department: 'B.Tech CSE' },
  { name: 'Ayush kumar giri', department: 'B.Tech CSE' },
  { name: 'Bhumick Shah', department: 'BBA' },
  { name: 'Debajyoti Duley', department: 'B.Tech CSE' },
  { name: 'Hanshika Singh', department: 'B.Tech CSE' },
  { name: 'Harsh Kumar Mahato', department: 'B.Tech CSE' },
  { name: 'Koyel Chatterjee', department: 'B.Tech CSE (AI-ML)' },
  { name: 'Krishna Kumar Barnwal', department: 'B.Tech CSE (AI-ML)' },
  { name: 'Kumar Abhinav', department: 'B.Tech CSE' },
  { name: 'Md Tausif Raza', department: 'B.Tech CSE' },
  { name: 'Sangita Dey', department: 'B.Tech CSE (DS)' },
  { name: 'Saubhagya Shashi', department: 'B.Tech CSE' },
  { name: 'Sawan Kumar', department: 'B.Tech CSE' },
  { name: 'Shivam Kumar', department: 'B.Tech CSE' },
  { name: 'Shweta Kumari', department: 'B.Tech CSE' },
  { name: 'Sidharth kumar', department: 'B.Tech CSE (DS)' },
  { name: 'Snigdha Chakraborty', department: 'B.Tech CSE (AI-ML)' },
  { name: 'Subham Paul', department: 'B.Tech CSE' },
  { name: 'Tanisha Roy', department: 'B.Tech CSE' },
  { name: 'Vishaka kumari', department: 'B.Tech IT' },
];
