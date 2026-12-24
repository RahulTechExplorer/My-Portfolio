export interface CertificationItem {
  id: string
  title: string
  issuer: string
  domain: 'Data & SQL' | 'Python' | 'AI & GenAI' | 'BI & Analytics'
  focus: string
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'hackerrank-sql',
    title: 'SQL Certification',
    issuer: 'HackerRank',
    domain: 'Data & SQL',
    focus: 'Structured queries, joins, filtering and aggregation skills.',
  },
  {
    id: 'mysql-skills',
    title: 'MySQL Skills Certification',
    issuer: 'MySQL Practice Credential',
    domain: 'Data & SQL',
    focus: 'Relational schema design, DDL/DML and analytical SQL.',
  },
  {
    id: 'oneroadmap-da',
    title: 'Data Analyst Certification',
    issuer: 'OneRoadmap',
    domain: 'BI & Analytics',
    focus: 'Data workflows, reporting fundamentals and insight generation.',
  },
  {
    id: 'skillstudio-pbi',
    title: 'Power BI Certification',
    issuer: 'SkillStudio',
    domain: 'BI & Analytics',
    focus: 'Dashboard design, DAX basics and interactive data visualization.',
  },
  {
    id: 'google-python',
    title: 'Crash Course on Python',
    issuer: 'Google — Coursera',
    domain: 'Python',
    focus: 'Core Python programming, structures, loops and scripting.',
  },
  {
    id: 'cisco-python',
    title: 'Python Essentials 1 & 2',
    issuer: 'Cisco Networking Academy',
    domain: 'Python',
    focus: 'Foundational to intermediate Python programming concepts.',
  },
  {
    id: 'ms-linkedin-genai',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn',
    domain: 'AI & GenAI',
    focus: 'Generative AI concepts, productivity and responsible usage.',
  },
  {
    id: 'google-intro-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google',
    domain: 'AI & GenAI',
    focus: 'Core principles of generative models and real-world applications.',
  },
  {
    id: 'intro-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'AI Foundations Program',
    domain: 'AI & GenAI',
    focus: 'Overview of AI systems, search, reasoning and modern domains.',
  },
  {
    id: 'intro-agent',
    title: 'Introduction to Agent',
    issuer: 'AI Agents Learning Track',
    domain: 'AI & GenAI',
    focus: 'Understanding autonomous AI agents and tool-assisted workflows.',
  },
]

export interface AchievementItem {
  id: string
  title: string
  subtitle: string
  description: string
  highlight: string
  icon: 'trophy' | 'users' | 'sparkles' | 'briefcase' | 'globe'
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
  },
  {
    id: 'mathnify-president',
    title: 'President — MATHnify Club',
    subtitle: 'Campus Leadership',
    description:
      'Led student community initiatives and organized 15+ events spanning technical engagement and peer learning.',
    highlight: '15+ Events Organized',
    icon: 'users',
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
      'Certified at the C2 Proficient level in English — the highest CEFR benchmark for professional communication.',
    highlight: 'CEFR Level C2',
    icon: 'globe',
  },
]
