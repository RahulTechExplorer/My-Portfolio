export type SkillCategoryId =
  | 'programming'
  | 'data'
  | 'web'
  | 'tools'
  | 'aiml'

export interface SkillItem {
  name: string
  /** Optional authentic label only — never fabricated percentages */
  levelLabel?: string
  note?: string
  iconSlug?: string
}

export interface SkillCategory {
  id: SkillCategoryId
  label: string
  shortLabel: string
  tagline: string
  accent: string
  skills: SkillItem[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    shortLabel: 'Programming',
    tagline: 'Core languages used across coursework, analytics and web applications.',
    accent: '#F58220',
    skills: [
      { name: 'Python', levelLabel: 'Core Focus', note: 'Data workflows, scripting & applied AI', iconSlug: 'python' },
      { name: 'SQL', levelLabel: 'Core & Advanced', note: 'DDL, DML, joins, CTEs & window functions', iconSlug: 'mysql' },
      { name: 'JavaScript', levelLabel: 'Interactive Web', note: 'DOM, ES6 logic & animation integration', iconSlug: 'javascript' },
      { name: 'C', levelLabel: 'Academic', note: 'Foundational programming & problem solving', iconSlug: 'c' },
      { name: 'Java (Basics)', levelLabel: 'Basics', note: 'Core syntax & object-oriented fundamentals', iconSlug: 'openjdk' },
    ],
  },
  {
    id: 'data',
    label: 'Data Analytics',
    shortLabel: 'Data Analytics',
    tagline: 'Cleaning, transforming, querying and visualizing datasets for clear reporting.',
    accent: '#38BDF8',
    skills: [
      { name: 'Pandas', levelLabel: 'Hands-on', note: 'Data cleaning, imputation & feature engineering', iconSlug: 'pandas' },
      { name: 'NumPy', levelLabel: 'Hands-on', note: 'Numerical arrays & analytical transformations', iconSlug: 'numpy' },
      { name: 'Matplotlib', levelLabel: 'Visualization', note: 'Exploratory charts & trend plotting', iconSlug: 'python' },
      { name: 'MySQL', levelLabel: 'Core & Advanced', note: 'RDBMS, joins, window functions & CTEs', iconSlug: 'mysql' },
      { name: 'Power BI', levelLabel: 'BI Reporting', note: 'Interactive dashboards, KPI cards & slicers', iconSlug: 'powerbi' },
      { name: 'Microsoft Excel', levelLabel: 'Analytics', note: 'Pivot tables, formulas & interactive dashboards', iconSlug: 'excel' },
      { name: 'DAX (Basics)', levelLabel: 'Basics', note: 'Foundational measures & KPI logic' },
      { name: 'Data Cleaning', levelLabel: 'Practice', note: 'Missing value handling & standardization' },
      { name: 'Exploratory Data Analysis', levelLabel: 'Practice', note: 'Pattern discovery & customer segmentation' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    shortLabel: 'Web Dev',
    tagline: 'Responsive interfaces paired with smooth motion and scroll storytelling.',
    accent: '#F58220',
    skills: [
      { name: 'HTML5', levelLabel: 'Hands-on', note: 'Semantic, accessible multi-page structure', iconSlug: 'html5' },
      { name: 'CSS3', levelLabel: 'Hands-on', note: 'Responsive layouts, Flexbox, Grid & polish', iconSlug: 'css' },
      { name: 'JavaScript', levelLabel: 'Hands-on', note: 'Dynamic UI state, events & localStorage', iconSlug: 'javascript' },
      { name: 'GSAP', levelLabel: 'Motion', note: 'Timelines, ScrollTrigger & choreography', iconSlug: 'greensock' },
      { name: 'Locomotive Scroll', levelLabel: 'Motion', note: 'Smooth scroll-driven experiences' },
      { name: 'Scroll.js', levelLabel: 'Motion', note: 'Scroll reveal & interactive viewport cues' },
      { name: 'Responsive Design', levelLabel: 'Practice', note: 'Mobile-first layouts & fast load times' },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    shortLabel: 'Tools',
    tagline: 'Daily workflow tools for version control, notebooks and database pipelines.',
    accent: '#A78BFA',
    skills: [
      { name: 'Git', levelLabel: 'Version Control', note: 'Branching, commits & collaboration', iconSlug: 'git' },
      { name: 'GitHub', levelLabel: 'Repositories', note: 'Hosting 14 public projects & code history', iconSlug: 'github' },
      { name: 'VS Code', levelLabel: 'Primary Editor', note: 'Extensions, debugging & modern workflows', iconSlug: 'vscode' },
      { name: 'Jupyter Notebook', levelLabel: 'Notebooks', note: 'Iterative data cleaning & analysis docs', iconSlug: 'jupyter' },
      { name: 'Anaconda', levelLabel: 'Environment', note: 'Python & data science package management', iconSlug: 'anaconda' },
      { name: 'SQLAlchemy', levelLabel: 'ORM / Bridge', note: 'Loading Pandas DataFrames into MySQL', iconSlug: 'sqlalchemy' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    shortLabel: 'AI / ML',
    tagline: 'Academic foundation in intelligent systems combined with practical AI tools.',
    accent: '#34D399',
    skills: [
      { name: 'Artificial Intelligence Fundamentals', levelLabel: 'B.Tech Specialization', note: 'Problem solving & core AI concepts' },
      { name: 'Machine Learning Fundamentals', levelLabel: 'Fundamentals', note: 'Data preparation, features & model concepts' },
      { name: 'Deep Learning Fundamentals', levelLabel: 'Fundamentals', note: 'Neural networks & vision concepts (e.g., YOLO)' },
      { name: 'Generative AI', levelLabel: 'Exploration', note: 'Prompt workflows, Gemini AI & DistilGPT-2' },
      { name: 'AI-Assisted Development', levelLabel: 'Workflow', note: 'Research, debugging & accuracy review' },
    ],
  },
]

export interface TechShowcaseLogo {
  name: string
  slug: string
  color: string
  category: string
}

export const TECH_SHOWCASE_LOGOS: TechShowcaseLogo[] = [
  { name: 'Python', slug: 'python', color: '#3776AB', category: 'Language' },
  { name: 'JavaScript', slug: 'javascript', color: '#F7DF1E', category: 'Web' },
  { name: 'HTML5', slug: 'html5', color: '#E34F26', category: 'Web' },
  { name: 'CSS3', slug: 'css', color: '#663399', category: 'Web' },
  { name: 'React', slug: 'react', color: '#61DAFB', category: 'UI' },
  { name: 'MySQL', slug: 'mysql', color: '#4479A1', category: 'Database' },
  { name: 'Power BI', slug: 'powerbi', color: '#F2C811', category: 'BI' },
  { name: 'GitHub', slug: 'github', color: '#FFFFFF', category: 'Platform' },
  { name: 'Git', slug: 'git', color: '#F05032', category: 'VCS' },
  { name: 'Pandas', slug: 'pandas', color: '#8EA2FF', category: 'Data' },
  { name: 'NumPy', slug: 'numpy', color: '#4DABCF', category: 'Data' },
]

export const ORBIT_SKILLS = [
  { name: 'Python', slug: 'python', ring: 'inner', angle: 0, color: '#3776AB' },
  { name: 'JavaScript', slug: 'javascript', ring: 'inner', angle: 72, color: '#F7DF1E' },
  { name: 'HTML5', slug: 'html5', ring: 'inner', angle: 144, color: '#E34F26' },
  { name: 'CSS3', slug: 'css', ring: 'inner', angle: 216, color: '#663399' },
  { name: 'MySQL', slug: 'mysql', ring: 'inner', angle: 288, color: '#4479A1' },
  { name: 'Pandas', slug: 'pandas', ring: 'outer', angle: 30, color: '#8EA2FF' },
  { name: 'NumPy', slug: 'numpy', ring: 'outer', angle: 90, color: '#4DABCF' },
  { name: 'Power BI', slug: 'powerbi', ring: 'outer', angle: 150, color: '#F2C811' },
  { name: 'Git', slug: 'git', ring: 'outer', angle: 210, color: '#F05032' },
  { name: 'GitHub', slug: 'github', ring: 'outer', angle: 270, color: '#FFFFFF' },
  { name: 'React', slug: 'react', ring: 'outer', angle: 330, color: '#61DAFB' },
] as const

export const SOFT_SKILLS = [
  'Business Communication',
  'Stakeholder & Client Engagement',
  'Analytical Thinking',
  'Problem-Solving',
  'Teamwork',
  'Leadership',
  'Time Management',
  'Deadline Management',
  'Attention to Detail',
  'Quick Learning',
] as const
