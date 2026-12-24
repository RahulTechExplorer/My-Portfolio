export type ProjectCategory = 'all' | 'data' | 'web' | 'ai'

export type ProjectVisualType =
  | 'customer-analytics'
  | 'excel-dashboard'
  | 'eduhub'
  | 'zwigato'
  | 'todo'
  | 'luxe-watch'
  | 'ai-medical'
  | 'careermate'
  | 'health-chatbot'
  | 'connect4'
  | 'calculator'
  | 'netflix-clone'

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'all'>
  featured: boolean
  description: string
  technologies: string[]
  highlights: string[]
  githubUrl?: string
  repoName?: string
  metrics?: { label: string; value: string }[]
  visual: ProjectVisualType
  badge?: string
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'data', label: 'Data Analytics' },
  { id: 'web', label: 'Web Development' },
  { id: 'ai', label: 'AI / ML' },
]

/**
 * Verified projects from Rahul's resume and live GitHub profile:
 * https://github.com/RahulTechExplorer
 * Only genuine repository URLs are attached. No live deployments fabricated.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'customer-shopping-analysis',
    title: 'Customer Shopping Behavior Analysis',
    subtitle: 'End-to-End Retail Data Pipeline & BI Dashboard',
    category: 'data',
    featured: true,
    badge: 'Flagship Analytics',
    description:
      'An end-to-end data analytics project examining retail customer shopping behavior — from data cleaning in Python and SQL business querying to interactive stakeholder reporting in Power BI.',
    technologies: ['Python', 'Pandas', 'MySQL', 'SQLAlchemy', 'Power BI'],
    highlights: [
      'Cleaned and prepared 3,900 records and 18 columns.',
      'Addressed 37 missing ratings using category-wise median imputation.',
      'Engineered 2 customer segmentation features (age group, purchase frequency in days).',
      'Answered 10 business questions using SQL aggregations, subqueries, CASE, CTEs and ROW_NUMBER().',
      'Identified that 80% of customers were in the Loyal segment, while only 27% subscribed.',
      'Built a Power BI dashboard analyzing $233K in purchases with KPI cards, charts and slicers.',
    ],
    metrics: [
      { label: 'Records', value: '3,900' },
      { label: 'Purchases', value: '$233K' },
      { label: 'Loyal', value: '80%' },
    ],
    githubUrl:
      'https://github.com/RahulTechExplorer/customer-trends-data-analysis-SQL-Python-PowerBI',
    repoName: 'customer-trends-data-analysis-SQL-Python-PowerBI',
    visual: 'customer-analytics',
  },
  {
    id: 'excel-analytics-dashboard',
    title: 'Excel Data Analytics Dashboard',
    subtitle: 'Interactive Spreadsheet Reporting & Business Insights',
    category: 'data',
    featured: true,
    badge: 'Resume Project',
    description:
      'Structured business reporting workbook transforming raw records into an analysis-ready dataset with Pivot Tables, Pivot Charts and interactive summaries.',
    technologies: ['Microsoft Excel', 'Pivot Tables', 'Pivot Charts', 'AI Tools'],
    highlights: [
      'Data cleaning, formatting and structuring from raw datasets.',
      'Applied Excel formulas and functions for analytical metrics.',
      'Pivot Table summarization and dynamic Pivot Chart visualizations.',
      'Interactive dashboard development surfacing business insights.',
    ],
    metrics: [
      { label: 'Core Tool', value: 'Excel' },
      { label: 'Reporting', value: 'Pivots' },
    ],
    visual: 'excel-dashboard',
  },
  {
    id: 'rahul-eduhub',
    title: 'Rahul EduHub',
    subtitle: 'Performance-Optimized Multi-Page Educational Site',
    category: 'web',
    featured: true,
    badge: '95+ Lighthouse',
    description:
      'A fully responsive multi-page educational website crafted with clean HTML, CSS and JavaScript, featuring smooth AOS scroll animations and fast loading with zero layout shift.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'AOS'],
    highlights: [
      'Fully responsive multi-page website architecture.',
      'Smooth AOS scroll-triggered animations.',
      'Optimized responsive layouts with no layout shifts.',
      'Achieved a 95+ Lighthouse performance score.',
    ],
    metrics: [
      { label: 'Lighthouse', value: '95+' },
      { label: 'Layout', value: 'Multi-page' },
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/Rahul-EduHub',
    repoName: 'Rahul-EduHub',
    visual: 'eduhub',
  },
  {
    id: 'luxury-watch-website',
    title: 'Luxury Watch Website',
    subtitle: 'LUXE TIMEPIECES — Interactive E-Commerce Concept',
    category: 'web',
    featured: true,
    badge: 'GSAP Showcase',
    description:
      'LUXE TIMEPIECES is a luxury-themed responsive watch storefront combining GSAP animations, parallax scrolling, a video hero banner, working cart logic and a checkout modal.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    highlights: [
      'Premium luxury-themed visual direction and typography.',
      'Parallax scrolling and video hero banner.',
      'Animated product cards with interactive shopping cart.',
      'Checkout modal and mobile-friendly hamburger navigation.',
    ],
    metrics: [
      { label: 'Motion', value: 'GSAP' },
      { label: 'GitHub', value: '1 Star' },
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/Luxury-Watch-Website',
    repoName: 'Luxury-Watch-Website',
    visual: 'luxe-watch',
  },
  {
    id: 'zwigato-recipe',
    title: 'Zwigato Food Recipe Website',
    subtitle: 'Responsive Culinary Showcase & Recipe Layout',
    category: 'web',
    featured: true,
    description:
      'A clean, mobile-friendly food recipe website designed to present culinary dishes with balanced visual hierarchy, structured sections and responsive layouts.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Responsive food recipe website built for desktop and mobile.',
      'Clean interface and structured recipe card styling.',
      'Mobile-friendly navigation and layout adaptation.',
    ],
    githubUrl:
      'https://github.com/RahulTechExplorer/Zwigato-Food-Recipe-Website-Fully-Responsive',
    repoName: 'Zwigato-Food-Recipe-Website-Fully-Responsive',
    visual: 'zwigato',
  },
  {
    id: 'todo-list-app',
    title: 'To-Do List Application',
    subtitle: 'Persistent Task Manager with GSAP Motion',
    category: 'web',
    featured: true,
    description:
      'A stylish, responsive task management web application powered by LocalStorage persistence and smooth GSAP UI transitions.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    highlights: [
      'Add, complete and delete tasks smoothly.',
      'LocalStorage persistence so tasks remain across page refreshes.',
      'Smooth GSAP-powered UI animations.',
      'Clean, mobile-friendly interface.',
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/Todo_List',
    repoName: 'Todo_List',
    visual: 'todo',
  },
  {
    id: 'ai-medicalbot',
    title: 'AI Medical Diagnosis Bot',
    subtitle: 'YOLO Image Detection + Gemini AI Assistant',
    category: 'ai',
    featured: false,
    badge: 'GitHub Discovery',
    description:
      'An AI-powered medical diagnosis chatbot combining YOLO for medical image detection with Gemini AI insights inside an intuitive multilingual Streamlit UI.',
    technologies: ['Python', 'YOLO', 'Gemini AI', 'Streamlit'],
    highlights: [
      'Upload medical images for YOLO-powered detection.',
      'Multilingual responses with speech-to-text and text-to-speech interaction.',
      'Contextual medical guidance powered by Gemini AI in a Streamlit interface.',
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/AI_medicalbot',
    repoName: 'AI_medicalbot',
    visual: 'ai-medical',
  },
  {
    id: 'careermate-ai',
    title: 'CareerMate.AI',
    subtitle: 'AI-Powered Career Guidance Platform',
    category: 'ai',
    featured: false,
    badge: 'GitHub Discovery',
    description:
      'A Python career guidance assistant powered by Gemini AI offering personalized job paths, resume analysis, mock interviews and skill recommendations.',
    technologies: ['Python', 'Gemini AI', 'Voice Interaction'],
    highlights: [
      'Personalized job path and skill recommendations.',
      'Resume analysis and mock interview support.',
      'Voice interaction paired with clear text responses.',
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/CareerMate.AI',
    repoName: 'CareerMate.AI',
    visual: 'careermate',
  },
  {
    id: 'health-chatbot-techsaksham',
    title: 'AI Health Chatbot (TechSaksham)',
    subtitle: 'Symptom Guidance Assistant via Hugging Face',
    category: 'ai',
    featured: false,
    badge: 'TechSaksham AICTE',
    description:
      'Developed as part of the TechSaksham AICTE initiative — a health assistant utilizing Hugging Face DistilGPT-2 to analyze symptoms and offer basic well-being guidance.',
    technologies: ['Python', 'Hugging Face', 'DistilGPT-2'],
    highlights: [
      'Symptom analysis and basic health guidance responses.',
      'Uses Hugging Face DistilGPT-2 for contextual replies.',
      'Clearly scoped as educational guidance, not medical diagnosis.',
    ],
    githubUrl:
      'https://github.com/RahulTechExplorer/AI-Powered-Health-Chatbot-Tech-Saksham-AICTE',
    repoName: 'AI-Powered-Health-Chatbot-Tech-Saksham-AICTE',
    visual: 'health-chatbot',
  },
  {
    id: 'connect-4-game',
    title: 'Connect 4 Browser Game',
    subtitle: 'Two-Player Interactive Logic Game',
    category: 'web',
    featured: false,
    badge: 'GitHub Discovery',
    description:
      'A browser-based two-player Connect 4 game built with HTML, CSS and JavaScript featuring interactive turns and complete win detection.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Two-player interactive gameplay in the browser.',
      'Full horizontal, vertical and diagonal win detection.',
      'Responsive grid styling with clean visual feedback.',
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/Connect_4_game',
    repoName: 'Connect_4_game',
    visual: 'connect4',
  },
  {
    id: 'gsap-calculator',
    title: 'Interactive GSAP Calculator',
    subtitle: 'Keyboard-Friendly Responsive Utility App',
    category: 'web',
    featured: false,
    badge: 'GitHub Discovery',
    description:
      'A responsive calculator built with HTML, CSS and JavaScript featuring keyboard input support and smooth GSAP button animations.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    highlights: [
      'Arithmetic operations with keyboard input support.',
      'Smooth GSAP-powered UI feedback animations.',
      'Responsive sizing across mobile and desktop screens.',
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/Calculator',
    repoName: 'Calculator',
    visual: 'calculator',
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Responsive Clone',
    subtitle: 'Streaming UI Layout Practice',
    category: 'web',
    featured: false,
    badge: 'GitHub Discovery',
    description:
      'A fully responsive recreation of the Netflix landing and browsing interface built using clean HTML and CSS layout techniques.',
    technologies: ['HTML5', 'CSS3', 'Responsive Design'],
    highlights: [
      'Responsive layout adapting smoothly across breakpoints.',
      'Clean media-row grids and dark-mode visual hierarchy.',
      'Early web layout craftsmanship milestone.',
    ],
    githubUrl: 'https://github.com/RahulTechExplorer/Netflix-Clone-Responsive',
    repoName: 'Netflix-Clone-Responsive',
    visual: 'netflix-clone',
  },
]
