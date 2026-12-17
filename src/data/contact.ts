export interface OfficeHourSlot {
  label: string;
  time: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ACADEMIC_YEARS = [
  'First Year',
  'Second Year',
  'Third Year',
  'Final Year',
  'Post Graduate',
  'Faculty',
  'Other',
] as const;

export const REGULAR_HOURS: OfficeHourSlot[] = [
  { label: 'Tuesday - Saturday', time: '9:00 AM - 6:00 PM' },
  { label: 'Monday', time: '10:00 AM - 4:00 PM' },
  { label: 'Sunday', time: 'Closed' },
];

export const WORKSHOP_HOURS: OfficeHourSlot[] = [
  { label: 'Weekday Workshops', time: '3:30 PM - 5:30 PM' },
  { label: 'Weekend Workshops', time: '10:00 AM - 5:00 PM' },
  { label: 'Special Events', time: 'As Scheduled' },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: 'faq-join',
    question: 'How can I join CyberCell BCET?',
    answer:
      'You can join by filling out our membership form, attending our orientation sessions, or contacting us directly. We welcome students from all years and departments.',
  },
  {
    id: 'faq-experience',
    question: 'Do I need prior cybersecurity experience?',
    answer:
      'Not at all! We welcome beginners and provide comprehensive training from basics to advanced topics. Our mentorship program helps new members get started.',
  },
  {
    id: 'faq-activities',
    question: 'What activities does CyberCell organize?',
    answer:
      'We organize workshops, CTF competitions, guest lectures, research projects, and networking events. Check our events page for upcoming activities.',
  },
  {
    id: 'faq-research',
    question: 'Can I contribute to research projects?',
    answer:
      'Absolutely! We encourage members to participate in research projects. We provide guidance and resources for students interested in cybersecurity research.',
  },
  {
    id: 'faq-meetings',
    question: 'How often do you meet?',
    answer:
      'We have regular weekly meetings, monthly workshops, and special events throughout the semester. The schedule is shared with all members in advance.',
  },
];
