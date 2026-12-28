export interface CertificationItem {
  id: string
  title: string
  issuer: string
  domain:
    | 'Data & SQL'
    | 'Python'
    | 'AI & GenAI'
    | 'BI & Analytics'
    | 'Cloud & Web'
    | 'Communication'
    | 'Recognition'
  focus: string
  /** Optional issued date displayed on the card/modal when verified */
  issuedOn?: string
  /** Optional path to a crisp certificate image (.png/.jpg/.webp) or PDF shown on hover/modal */
  certificateImage?: string
  /** Optional path to the original certificate PDF */
  certificatePdf?: string
  /** Optional external verification / credential URL */
  credentialUrl?: string
}

export const CERTIFICATIONS: CertificationItem[] = [
  // --- 21 Original Certificate Files (Google Drive + LinkedIn) ---
  {
    id: 'cisco-python-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG',
    domain: 'Python',
    focus: 'Core Python 3 syntax, algorithms, scripting and standard library foundations.',
    issuedOn: '01 Jan 2026',
    certificateImage: '/certificates/Cisco-Python-Essentials-1.jpg',
    credentialUrl:
      'https://www.credly.com/badges/1ce7a00e-705e-4cd9-863a-76f2d6f50fc9/linked_in_profile',
  },
  {
    id: 'cisco-python-2',
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy & OpenEDG',
    domain: 'Python',
    focus: 'Multi-module Python 3 programs, OOP design and intermediate applications.',
    issuedOn: '03 Jan 2026',
    certificateImage: '/certificates/Cisco-Python-Essentials-2.jpg',
    credentialUrl:
      'https://www.credly.com/badges/1877b525-3315-421e-ae73-d41cbc070c4f/linked_in_profile',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    domain: 'Cloud & Web',
    focus: 'AWS core cloud services, architecture, security and cloud fundamentals.',
    issuedOn: '17 Dec 2025',
    certificateImage: '/certificates/AWS-Cloud-Practitioner-Essentials.png',
    certificatePdf: '/certificates/AWS-Cloud-Practitioner-Essentials.pdf',
  },
  {
    id: 'tata-forage-dv',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata Group — Forage',
    domain: 'BI & Analytics',
    focus: 'Framing business scenarios, choosing visuals and communicating insights.',
    issuedOn: '11 Oct 2024',
    certificateImage: '/certificates/Tata-Forage-Data-Visualisation.jpg',
    credentialUrl:
      'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Tata/MyXvBcppsW2FkNYCX_Tata%20Group_uzHhSN2Zzp4oc9aoz_1728625512898_completion_certificate.pdf',
  },
  {
    id: 'techsaksham-ai',
    title: 'AI: Transformative Learning with TechSaksham',
    issuer: 'Microsoft, SAP & Edunet Foundation',
    domain: 'AI & GenAI',
    focus: 'AICTE internship program on applied AI and transformative learning.',
    certificateImage: '/certificates/TechSaksham-AI-Internship.jpg',
  },
  {
    id: 'jyesta-internship',
    title: 'Full-Stack Web Development Internship',
    issuer: 'Jyesta Corporate Entity',
    domain: 'Cloud & Web',
    focus: 'Completed full-stack web development internship (Sep 2025 – Nov 2025).',
    issuedOn: '16 Nov 2025',
    certificateImage: '/certificates/Jyesta-FullStack-Internship.jpg',
  },
  {
    id: 'jyesta-training',
    title: 'Full-Stack Web Development Training',
    issuer: 'Jyesta Corporate Entity',
    domain: 'Cloud & Web',
    focus: 'Theoretical and hands-on full-stack web development training (Sep – Oct 2025).',
    issuedOn: '15 Oct 2025',
    certificateImage: '/certificates/Jyesta-FullStack-Training.jpg',
  },
  {
    id: 'internpe-web',
    title: 'Web Development Internship',
    issuer: 'InternPe',
    domain: 'Cloud & Web',
    focus: 'Web development internship completed from 07 July 2025 to 03 August 2025.',
    issuedOn: '03 Aug 2025',
    certificateImage: '/certificates/InternPe-Web-Development.png',
  },
  {
    id: 'gfg-python',
    title: 'Free Python Course (3-Week)',
    issuer: 'GeeksforGeeks',
    domain: 'Python',
    focus: 'Completed 3-week structured Python programming course.',
    issuedOn: '13 Jul 2025',
    certificateImage: '/certificates/GFG-Python-Course.jpg',
    credentialUrl:
      'https://media.geeksforgeeks.org/courses/certificates/cc03ac0c4a85bb3be442a9e8bb9d38b0.pdf',
  },
  {
    id: 'codechef-500',
    title: '500 Difficulty Rating',
    issuer: 'CodeChef',
    domain: 'Python',
    focus: 'Completed all practice problems for the 500 difficulty rating track.',
    issuedOn: '13 Jan 2024',
    certificateImage: '/certificates/CodeChef-500-Difficulty.jpg',
    credentialUrl: 'https://www.codechef.com/certificates/public/864d974',
  },
  {
    id: 'ef-set-c2-cert',
    title: 'EF SET English Certificate (C2 Proficient)',
    issuer: 'EF SET',
    domain: 'Communication',
    focus:
      'Scored 84/100 (C2 Proficient) across Reading, Listening, Writing and Speaking.',
    issuedOn: '28 Nov 2025',
    certificateImage: '/certificates/EF-SET-C2-Certificate.jpg',
    certificatePdf: '/certificates/EF-SET-C2-Certificate.pdf',
    credentialUrl: 'https://cert.efset.org/en/2F5CTk',
  },
  {
    id: 'ignite-2k25-cert',
    title: 'IGNITE-2K25 — Certificate of Appreciation',
    issuer: 'Narsimha Reddy Engineering College',
    domain: 'Recognition',
    focus:
      'National Level Project Expo recognition for Medical Diagnosis support with AI.',
    issuedOn: '21 Feb 2025',
    certificateImage: '/certificates/IGNITE-2K25-Certificate.jpg',
    certificatePdf: '/certificates/IGNITE-2K25-Certificate.pdf',
  },
  {
    id: 'flipkart-scoa',
    title: 'SCOA Warehouse Training Program',
    issuer: 'Flipkart — Supply Chain Operations Academy',
    domain: 'Recognition',
    focus: 'Passed pre-assessment exam for aspiring supply chain professionals.',
    issuedOn: '23 Apr 2025',
    certificateImage: '/certificates/Flipkart-SCOA-Warehouse.jpg',
  },
  {
    id: 'royals-coaching',
    title: 'Pro Coaching Foundation — Level 1',
    issuer: 'Royals Sports Group',
    domain: 'Recognition',
    focus: 'Completed Pro Coaching Foundation Level 1 via Royals Coaching Hub.',
    issuedOn: '24 Dec 2025',
    certificateImage: '/certificates/Royals-Coaching-Level-1.jpg',
    credentialUrl:
      'https://api.royalscoachinghub.com/pdfs/a28af59a-51ff-40e9-a431-bfc04419ba80/certificate',
  },
  {
    id: 'udemy-html',
    title: 'Learn to Build HTML Responsive Real-world Modern Websites',
    issuer: 'Udemy',
    domain: 'Cloud & Web',
    focus: '6-hour hands-on course building responsive HTML5 modern websites.',
    issuedOn: '18 Oct 2024',
    certificateImage: '/certificates/Udemy-HTML-Responsive-Websites.jpg',
    credentialUrl:
      'https://udemy-certificate.s3.amazonaws.com/image/UC-395d0119-0b76-4881-abb2-c90a04f95351.jpg?v=1729194336000',
  },
  {
    id: 'gl-html',
    title: 'Front End Development - HTML',
    issuer: 'Great Learning',
    domain: 'Cloud & Web',
    focus: 'HTML5 fundamentals, semantic structure and front-end foundations.',
    issuedOn: 'Oct 2024',
    certificateImage: '/certificates/GreatLearning-Frontend-HTML.jpg',
    credentialUrl:
      'https://dtmvamahs40ux.cloudfront.net/ComplementaryCourseCertificate/5510367/original/Rahul_Kumar20241015-71-3hvf2u.jpg',
  },
  {
    id: 'gl-intro-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Great Learning',
    domain: 'AI & GenAI',
    focus: 'Overview of AI systems, search, reasoning and modern domains.',
    issuedOn: 'Oct 2024',
    certificateImage: '/certificates/GreatLearning-Intro-AI.jpg',
    credentialUrl:
      'https://dtmvamahs40ux.cloudfront.net/ComplementaryCourseCertificate/5476177/original/Rahul_Kumar20241008-72-1d2kcrb.jpg',
  },
  {
    id: 'gl-programming',
    title: 'Programming Basics',
    issuer: 'Great Learning',
    domain: 'Python',
    focus: 'Foundational programming logic, control flow and problem solving.',
    issuedOn: 'Sep 2024',
    certificateImage: '/certificates/GreatLearning-Programming-Basics.jpg',
    credentialUrl:
      'https://dtmvamahs40ux.cloudfront.net/ComplementaryCourseCertificate/5432706/original/Rahul_Kumar20240930-72-6oas8h.jpg',
  },
  {
    id: 'gl-chatgpt',
    title: 'ChatGPT for Beginners',
    issuer: 'Great Learning',
    domain: 'AI & GenAI',
    focus: 'Prompting techniques and practical workflows using ChatGPT.',
    issuedOn: 'Sep 2024',
    certificateImage: '/certificates/GreatLearning-ChatGPT-Beginners.jpg',
    credentialUrl:
      'https://dtmvamahs40ux.cloudfront.net/ComplementaryCourseCertificate/5426726/original/Rahul_Kumar20240929-73-8s6jw4.jpg',
  },
  {
    id: 'cc-css',
    title: 'CSS Certification Test',
    issuer: 'Complete Coding by Prashant Sir',
    domain: 'Cloud & Web',
    focus: 'CSS3 styling, layouts, Flexbox and responsive design assessment.',
    issuedOn: '15 Nov 2024',
    certificateImage: '/certificates/CompleteCoding-CSS.jpg',
    credentialUrl: 'https://learn.completecoding.in/verify-certificate?serialno=4INWS3RU',
  },
  {
    id: 'cc-html',
    title: 'HTML Certification Test',
    issuer: 'Complete Coding by Prashant Sir',
    domain: 'Cloud & Web',
    focus: 'HTML5 markup, semantic tags and web structure assessment.',
    issuedOn: '30 Jul 2024',
    certificateImage: '/certificates/CompleteCoding-HTML.jpg',
    credentialUrl: 'https://learn.completecoding.in/verify-certificate?serialno=KUBOXSMX',
  },
]

export interface AchievementItem {
  id: string
  title: string
  subtitle: string
  description: string
  highlight: string
  icon: 'trophy' | 'users' | 'sparkles' | 'briefcase' | 'globe'
  /** Optional path to a crisp certificate image shown on hover/modal */
  certificateImage?: string
  /** Optional path to the original certificate PDF for Open PDF */
  certificatePdf?: string
  /** Optional external verification URL */
  credentialUrl?: string
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ignite-2k25',
    title: 'IGNITE-2K25',
    subtitle: 'National Level Project Expo',
    description:
      'Received a Certificate of Appreciation at a National Level Project Expo for an AI medical diagnosis support system.',
    highlight: 'Certificate of Appreciation',
    icon: 'trophy',
    certificateImage: '/certificates/IGNITE-2K25-Certificate.jpg',
    certificatePdf: '/certificates/IGNITE-2K25-Certificate.pdf',
  },
  {
    id: 'mathnify-president',
    title: 'President — MATHnify Club',
    subtitle: 'Campus Leadership',
    description:
      'Led student community initiatives and organized 15+ events spanning technical engagement and peer learning.',
    highlight: '15+ Events Organized',
    icon: 'users',
    certificateImage: '/images/mathnify-president.jpg',
  },
  {
    id: 'mlsa',
    title: 'Microsoft Learn Student Ambassador',
    subtitle: 'Student Tech Community',
    description:
      'Active ambassador encouraging peer learning, Microsoft technologies and collaborative developer growth.',
    highlight: 'Community Ambassador',
    icon: 'sparkles',
  },
  {
    id: 'internshala',
    title: 'Internshala Student Assistant',
    subtitle: 'Campus Representative',
    description:
      'Supported student outreach and career-readiness engagement across the college campus.',
    highlight: 'Student Leadership',
    icon: 'briefcase',
  },
  {
    id: 'ef-set-c2',
    title: 'EF SET C2 Proficient',
    subtitle: 'English Communication',
    description:
      'Certified at the C2 Proficient level in English (84/100) — the highest CEFR benchmark for professional communication.',
    highlight: 'CEFR Level C2 · 84/100',
    icon: 'globe',
    certificateImage: '/certificates/EF-SET-C2-Certificate.jpg',
    certificatePdf: '/certificates/EF-SET-C2-Certificate.pdf',
    credentialUrl: 'https://cert.efset.org/2F5CTk',
  },
]
