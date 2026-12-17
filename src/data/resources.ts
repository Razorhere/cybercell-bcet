export interface ResourceTopic {
  id: 'documentation' | 'blog' | 'tools' | 'learning-path';
  label: string;
  tag: string;
  summary: string;
  items: { title: string; detail: string; meta?: string; url?: string }[];
}

export interface LegalTopic {
  id: 'privacy' | 'terms' | 'conduct';
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const RESOURCE_TOPICS: Record<ResourceTopic['id'], ResourceTopic> = {
  documentation: {
    id: 'documentation',
    label: 'Documentation & Club Guides',
    tag: '// docs',
    summary:
      'Core onboarding handbooks, workshop prep checklists, and lab setup standards maintained for CyberCell BCET members.',
    items: [
      {
        title: 'BCET CTF Lab Onboarding',
        detail:
          'Configure Linux tools, isolated browser profiles, SSH keys, and VPN access safely before your first lab session.',
        meta: 'Track 01 · Fundamentals',
      },
      {
        title: 'Git & GitHub Contribution Standard',
        detail:
          'Branching, clean commit messages, pull requests, and Hacktoberfest open-source workflow from our annual GitHub workshops.',
        meta: 'Track 02 · Engineering',
      },
      {
        title: 'Responsible Testing & Campus Scope Rules',
        detail:
          'Authorized targets only: practice labs, CTFs, and local VMs. Never scan or test campus or external assets without explicit written permission.',
        meta: 'Track 03 · Ethics',
      },
    ],
  },
  blog: {
    id: 'blog',
    label: 'Security Advisories & Briefs',
    tag: '// advisories',
    summary:
      'Campus cyber hygiene briefings and seminar takeaways covering phishing awareness, web vulnerabilities, and student account protection.',
    items: [
      {
        title: 'SQL Injection & Web Security Fundamentals',
        detail:
          'Notes from our foundational Ethical Hacking & SQL Injection seminar: parameterized queries, input validation, and threat modeling.',
        meta: 'Web Security',
      },
      {
        title: 'Spot Campus Phishing & Fake Fee Alerts',
        detail:
          'Verify sender domain headers, avoid urgent wire/UPI links, hover before clicking, and report suspicious messages immediately.',
        meta: 'Cyber Hygiene',
      },
      {
        title: 'Open Source Security & Dependency Hygiene',
        detail:
          'Reviewing lockfiles, checking package maintainers, and keeping personal GitHub repositories protected with 2FA.',
        meta: 'Open Source',
      },
    ],
  },
  tools: {
    id: 'tools',
    label: 'Practice Platforms & Toolkit',
    tag: '// labs',
    summary:
      'Recommended external labs and reference platforms to practice Linux, web exploitation, cryptography, and CTF problem solving.',
    items: [
      {
        title: 'OverTheWire (Bandit)',
        detail: 'Command-line and Linux fundamentals through progressive terminal wargames.',
        meta: 'Beginner',
        url: 'https://overthewire.org/wargames/bandit/',
      },
      {
        title: 'picoCTF',
        detail: 'Beginner-friendly CTF challenges spanning web, forensics, reverse engineering, and crypto.',
        meta: 'Beginner',
        url: 'https://picoctf.org/',
      },
      {
        title: 'TryHackMe',
        detail: 'Guided browser-based security rooms covering offensive and defensive tracks.',
        meta: 'Beginner–Intermediate',
        url: 'https://tryhackme.com/',
      },
      {
        title: 'OWASP Top 10 & Cheat Sheets',
        detail: 'Industry-standard reference for modern web application security vulnerabilities.',
        meta: 'Reference',
        url: 'https://owasp.org/www-project-top-ten/',
      },
    ],
  },
  'learning-path': {
    id: 'learning-path',
    label: 'CyberCell Learning Path',
    tag: '// roadmap',
    summary:
      'A zero-prerequisite 4-stage progression used across CyberCell BCET mentorship cohorts.',
    items: [
      {
        title: 'Stage 01 · Linux, Git & Networking Basics',
        detail: 'Shell mastery, HTTP/TCP-IP foundations, DNS, and collaborative GitHub workflows.',
        meta: 'Weeks 1–3',
      },
      {
        title: 'Stage 02 · Web Engineering & Security Mindset',
        detail: 'HTML/CSS/JS, how browsers talk to backends, authentication, and common OWASP flaws.',
        meta: 'Weeks 4–6',
      },
      {
        title: 'Stage 03 · CTF Tracks (Web, Forensics, Crypto, OSINT)',
        detail: 'Team-based problem solving in CyberCell labs and national online competitions.',
        meta: 'Weeks 7–10',
      },
      {
        title: 'Stage 04 · Research, Tooling & Mentorship',
        detail: 'Build security utilities, write technical breakdowns, and mentor the incoming batch.',
        meta: 'Ongoing',
      },
    ],
  },
};

export const LEGAL_TOPICS: Record<LegalTopic['id'], LegalTopic> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'CyberCell BCET · Official Site Policy',
    sections: [
      {
        heading: 'Information You Share',
        body: 'Details entered in the CyberCell BCET contact, membership inquiry, or newsletter forms are used solely to respond to your inquiry, share club event updates, or coordinate student onboarding at Bengal College of Engineering and Technology.',
      },
      {
        heading: 'Local Preferences',
        body: 'Your display theme preference (dark or light mode) and session terminal banner state are stored locally in your browser via localStorage and sessionStorage without third-party ad tracking.',
      },
      {
        heading: 'Questions or Removal',
        body: 'To update or remove any inquiry details sent to the club, email cybercell.bcet@gmail.com.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    updated: 'CyberCell BCET · Community Guidelines',
    sections: [
      {
        heading: 'Authorized Educational Purpose',
        body: 'All cybersecurity workshops, CTF challenges, and reference materials presented by CyberCell BCET are strictly for defensive education, authorized practice environments, and ethical engineering.',
      },
      {
        heading: 'Event Participation',
        body: 'Seat capacities, durations, and schedules listed for Cyberverse, bootcamps, and recruitment drives reflect current club planning and may be updated by student coordinators prior to each event.',
      },
    ],
  },
  conduct: {
    id: 'conduct',
    title: 'Code of Conduct',
    updated: 'CyberCell BCET · Ethics & Community Standard',
    sections: [
      {
        heading: 'Respect & Inclusivity',
        body: 'CyberCell BCET welcomes students of every academic year, department, and skill level. Harassment, gatekeeping, or disrespectful conduct in workshops, labs, or online channels is never tolerated.',
      },
      {
        heading: 'Ethical Security Practice',
        body: 'Members commit to testing only within explicitly authorized CTF labs, personal VMs, or written-scope environments. Unauthorized probing of college, student, or third-party infrastructure is strictly prohibited.',
      },
      {
        heading: 'Collaborative Integrity',
        body: 'Share knowledge openly, credit teammates and open-source authors honestly, and report any website or lab issue responsibly to club leadership at cybercell.bcet@gmail.com.',
      },
    ],
  },
};
