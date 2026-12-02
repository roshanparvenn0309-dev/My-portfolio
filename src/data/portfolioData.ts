export interface ProfileInfo {
  fullName: string;
  shortName: string;
  title: string;
  degree: string;
  department: string;
  college: string;
  location: string;
  expectedGraduation: string;
  cgpa: string;
  careerGoal: string;
  heroDescription: string;
  aboutParagraphs: string[];
  photoPath: string;
  resumePath: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface CompletedInternship {
  id: string;
  number: string;
  organization: string;
  domain: 'Data Analytics' | 'Cloud Computing' | 'UI/UX Design' | 'Web Development';
  status: 'Completed';
  iconKey: 'analytics' | 'cloud' | 'design' | 'web';
  summary: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  iconKey:
    | 'c'
    | 'python'
    | 'java'
    | 'figma'
    | 'wireframe'
    | 'prototype'
    | 'ds'
    | 'oop'
    | 'solving'
    | 'devcpp'
    | 'idle'
    | 'notepad'
    | 'vscode';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'code' | 'design' | 'concepts' | 'tools';
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: 'Cybersecurity & AI' | 'AI & Career Tech' | 'Security & Cryptography';
  subtitle: string;
  summary: string;
  overview: string;
  features: string[];
  technologies: string[];
  repoUrl: string;
  liveUrl?: string;
  previewType: 'cybertrace' | 'careerpilot' | 'secureexam';
}

export interface CertificationEntry {
  id: string;
  title: string;
}

export interface CertificationOrganization {
  id: string;
  organization: string;
  iconKey: 'nptel' | 'skillrack' | 'tata' | 'saylor' | 'novitech' | 'hplife' | 'canva';
  certifications: CertificationEntry[];
}

export interface AchievementItem {
  id: string;
  title: string;
  venue: string;
  category: string;
  description: string;
}

export const PROFILE: ProfileInfo = {
  fullName: 'ROSHAN PARVEEN S',
  shortName: 'Roshan Parveen S',
  title: 'Aspiring AI-Enabled Software Engineer',
  degree: 'Bachelor of Engineering (B.E.)',
  department: 'Computer Science and Engineering',
  college: 'Agni College of Technology',
  location: 'Chennai, Tamil Nadu, India',
  expectedGraduation: '2024–2028',
  cgpa: '8.67',
  careerGoal:
    'To become an AI-Enabled Software Engineer by developing strong programming, software development, artificial intelligence, and problem-solving skills.',
  heroDescription:
    'Passionate about building intelligent applications, exploring emerging technologies, and transforming innovative ideas into meaningful software solutions.',
  aboutParagraphs: [
    'I am a Computer Science and Engineering student at Agni College of Technology in Chennai, Tamil Nadu, maintaining a CGPA of 8.67 with expected graduation in 2024–2028.',
    'I am passionate about programming, software development, artificial intelligence, and emerging technologies. I enjoy exploring new technologies, participating in technical events, developing practical projects, and continuously improving my technical knowledge.',
    'My goal is to build innovative software applications that solve real-world problems while strengthening my engineering foundation across web technologies, core programming, and AI-enabled workflows.',
  ],
  photoPath: '/images/profile.webp',
  resumePath: '/resume/Roshan_Resume.pdf',
  socials: {
    github: 'https://github.com/roshanparvenn0309-dev',
    linkedin: 'https://www.linkedin.com/in/s-roshan-parveen-643a5b327',
    email: 'roshanparvenn0309@gmail.com',
  },
};

export const COMPLETED_INTERNSHIPS: CompletedInternship[] = [
  {
    id: 'shriram-finance',
    number: '01',
    organization: 'Shriram Finance',
    domain: 'Data Analytics',
    status: 'Completed',
    iconKey: 'analytics',
    summary:
      'Completed an internship focused on Data Analytics workflows, structured data analysis, and analytical problem solving.',
  },
  {
    id: 'rise-3-0',
    number: '02',
    organization: 'RISE 3.0',
    domain: 'Cloud Computing',
    status: 'Completed',
    iconKey: 'cloud',
    summary:
      'Completed the RISE 3.0 internship in Cloud Computing, exploring cloud service concepts, infrastructure fundamentals, and deployment models.',
  },
  {
    id: 'bigbugs',
    number: '03',
    organization: 'BigBugs',
    domain: 'UI/UX Design',
    status: 'Completed',
    iconKey: 'design',
    summary:
      'Completed a UI/UX Design internship at BigBugs centered on user flows, wireframing, interface usability, and interactive prototyping.',
  },
  {
    id: 'rise-5-0',
    number: '04',
    organization: 'RISE 5.0',
    domain: 'Web Development',
    status: 'Completed',
    iconKey: 'web',
    summary:
      'Completed the RISE 5.0 internship in Web Development, applying modern frontend engineering principles and responsive web design.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Foundational programming syntax and structured logic',
    iconKey: 'code',
    items: [
      {name: 'C', level: 'Basics', iconKey: 'c'},
      {name: 'Python', level: 'Basics', iconKey: 'python'},
      {name: 'Java', level: 'Basics', iconKey: 'java'},
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    subtitle: 'Interface layout, user flows, and interactive design',
    iconKey: 'design',
    items: [
      {name: 'Figma', iconKey: 'figma'},
      {name: 'Wireframing', iconKey: 'wireframe'},
      {name: 'Prototyping', iconKey: 'prototype'},
    ],
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    subtitle: 'Computer science fundamentals and algorithmic thinking',
    iconKey: 'concepts',
    items: [
      {name: 'Data Structures', iconKey: 'ds'},
      {name: 'Object-Oriented Programming (OOP)', iconKey: 'oop'},
      {name: 'Problem Solving', iconKey: 'solving'},
    ],
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    subtitle: 'Editors and compilers used for coding and practice',
    iconKey: 'tools',
    items: [
      {name: 'DEV (C/C++)', iconKey: 'devcpp'},
      {name: 'IDLE (Python)', iconKey: 'idle'},
      {name: 'Notepad (Java)', iconKey: 'notepad'},
      {name: 'Visual Studio Code (VS Code)', iconKey: 'vscode'},
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cybertrace-ai',
    number: '01',
    title: 'CYBERTRACE AI',
    category: 'Cybersecurity & AI',
    subtitle: 'Cybersecurity Investigation & Attack Simulation',
    summary:
      'A cybersecurity investigation and predictive attack simulation dashboard designed to help security analysts reconstruct cyberattacks, examine digital evidence, monitor security incidents, and explore potential future attack scenarios.',
    overview:
      'CYBERTRACE AI provides security analysts with a structured investigation workspace to trace attack chains, inspect digital evidence repositories, visualize threat graphs, and evaluate defensive resilience across simulated what-if scenarios.',
    features: [
      'Security investigation dashboard for active incidents and threat posture',
      'Investigation timelines and digital evidence management',
      'Predictive attack simulation and what-if defense path visualization',
      'Governance controls, tool permissions, and audit logs',
      'Actionable security recommendations for posture improvement',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Recharts',
      'React Flow',
    ],
    repoUrl: 'https://github.com/roshanparvenn0309-dev/cybertrack.ai',
    previewType: 'cybertrace',
  },
  {
    id: 'careerpilot-ai',
    number: '02',
    title: 'CAREERPILOT AI',
    category: 'AI & Career Tech',
    subtitle: 'Career & Campus Placement Intelligence Platform',
    summary:
      'An AI-powered career and placement intelligence platform designed to help college students prepare for technical campus placements through resume analysis, smart job matching, skill-gap detection, personalized learning roadmaps, and AI-powered mock interviews.',
    overview:
      'CareerPilot AI equips engineering students for campus placements by combining Gemini-powered resume diagnostics, target role skill-gap benchmarking, structured weekly study roadmaps, and interactive mock interview practice within a unified student dashboard.',
    features: [
      'AI Resume Analyzer with structured rubric scoring and bullet-point rewrites',
      'Smart Job Matching against placement role skill profiles',
      'Skill Gap Detector comparing proficiency against target engineering roles',
      'Personalized Learning Roadmap and weekly study tracker',
      'AI Mock Interview practice with feedback and Progress Analytics',
      'Student Dashboard centralizing readiness metrics and activity',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express.js',
      'Google Gemini AI',
      'Recharts',
    ],
    repoUrl: 'https://github.com/roshanparvenn0309-dev/CareerPilot-AI',
    previewType: 'careerpilot',
  },
  {
    id: 'secure-exam-question-paper',
    number: '03',
    title: 'SECURE EXAM QUESTION PAPER SYSTEM',
    category: 'Security & Cryptography',
    subtitle: 'Question Paper Encryption & Integrity Verification',
    summary:
      'A web-based examination paper security workflow that enables creating and previewing question papers, applying client-side AES-GCM encryption for confidentiality, and computing SHA-256 hashes to detect unauthorized tampering.',
    overview:
      'Built as a college cybersecurity workflow application, this system guides users step-by-step from authoring or editing structured exam papers and previewing formatted layouts to protecting question text with Web Crypto AES-GCM 256-bit encryption and verifying document integrity through interactive SHA-256 hash comparison.',
    features: [
      'Create, edit, and manage exam metadata and MCQ/descriptive questions with local persistence',
      'Formatted college question paper preview prior to security processing',
      'Client-side AES-GCM 256-bit encryption displaying before-and-after ciphertext',
      'SHA-256 cryptographic hash generation and interactive tamper-detection simulation',
      'Final security audit summary confirming confidentiality and integrity checks',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Google Gemini API',
      'Express.js',
    ],
    repoUrl: 'https://github.com/roshanparvenn0309-dev/secure-exam-question-paper',
    previewType: 'secureexam',
  },
];

export const CERTIFICATION_GROUPS: CertificationOrganization[] = [
  {
    id: 'nptel',
    organization: 'NPTEL',
    iconKey: 'nptel',
    certifications: [
      {
        id: 'nptel-cyber-security-privacy',
        title: 'Cyber Security and Privacy – Elite Certification',
      },
      {
        id: 'nptel-deep-learning',
        title: 'Deep Learning',
      },
      {
        id: 'nptel-software-testing',
        title: 'Software Testing – Topper',
      },
    ],
  },
  {
    id: 'skillrack',
    organization: 'SkillRack',
    iconKey: 'skillrack',
    certifications: [
      {id: 'skillrack-c-programming', title: 'C Programming'},
      {id: 'skillrack-mysql', title: 'MySQL'},
      {id: 'skillrack-python', title: 'Python'},
      {id: 'skillrack-java', title: 'Java'},
    ],
  },
  {
    id: 'tata-forage',
    organization: 'Tata – Forage',
    iconKey: 'tata',
    certifications: [
      {
        id: 'tata-genai-data-analytics',
        title: 'GenAI Powered Data Analytics Job Simulation',
      },
      {
        id: 'tata-data-visualization',
        title: 'Data Visualization',
      },
    ],
  },
  {
    id: 'saylor-university',
    organization: 'Saylor University',
    iconKey: 'saylor',
    certifications: [
      {
        id: 'saylor-cryptography-network-security',
        title: 'Introduction to Cryptography and Network Security',
      },
    ],
  },
  {
    id: 'novitech',
    organization: 'Novitech Pvt. Ltd.',
    iconKey: 'novitech',
    certifications: [
      {
        id: 'novitech-data-analytics-masterclass',
        title: '30 Days Masterclass in Data Analytics',
      },
    ],
  },
  {
    id: 'hp-life',
    organization: 'HP LIFE',
    iconKey: 'hplife',
    certifications: [
      {
        id: 'hplife-professional-networking',
        title: 'Professional Networking for Career Growth',
      },
    ],
  },
  {
    id: 'canva',
    organization: 'Canva',
    iconKey: 'canva',
    certifications: [
      {
        id: 'canva-work-smarter-with-ai',
        title: 'Work Smarter with AI',
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hexawave',
    title: 'Hexawave Tech Fest Participation',
    venue: 'Technical Festival',
    category: 'Tech Event',
    description:
      'Participated in Hexawave Tech Fest, engaging with engineering peers, technical challenges, and emerging technology showcases.',
  },
  {
    id: 'tagore-quiz',
    title: 'Technical Quiz Participation',
    venue: 'Tagore Engineering College',
    category: 'Competition',
    description:
      'Competed in an inter-collegiate technical quiz testing core computer science fundamentals, programming concepts, and logical reasoning.',
  },
  {
    id: 'symposium',
    title: 'College-Level Symposium Participation',
    venue: 'Department & Campus Technical Events',
    category: 'Symposium',
    description:
      'Actively participated in college-level technical symposium events to broaden exposure across software engineering topics and collaborative problem solving.',
  },
  {
    id: 'hackathon',
    title: 'Hackathon Participation',
    venue: 'Collaborative Coding Event',
    category: 'Hackathon',
    description:
      'Participated in a hackathon environment focused on rapid ideation, prototype design, and team-based technical problem solving.',
  },
  {
    id: 'continuous-learning',
    title: 'Technical Learning & Certification Milestones',
    venue: 'NPTEL · Infosys · SkillRack · Simplilearn · saylor.org',
    category: 'Self-Directed Learning',
    description:
      'Completed structured coursework spanning cybersecurity, cloud computing, object-oriented programming, cryptography, C programming, and UI/UX prototyping.',
  },
];
