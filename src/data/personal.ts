export const PERSONAL_INFO = {
  fullName: 'Rahul Kumar',
  shortBrand: 'RK',
  greeting: "HELLO, I'M",
  tagline: 'Building. Learning. Innovating.',
  title: 'Web Developer | Python Developer | Data Enthusiast',
  animatedTitles: [
    'Web Developer',
    'Python Developer',
    'Data Enthusiast',
    'AI/ML Explorer',
  ],
  heroDescription:
    'Building digital experiences, transforming data into insights, and exploring intelligent technology solutions.',
  email: 'rahul2468ji@gmail.com',
  phone: '+91-6305181607',
  phoneHref: 'tel:+916305181607',
  linkedin: 'https://www.linkedin.com/in/rahulkumarsinghsharma/',
  github: 'https://github.com/RahulTechExplorer',
  location: 'Hyderabad, India',
  resumePath: '/resume/Rahul-Kumar-Resume.pdf',
  resumeImage: '/resume/Rahul-Kumar-Resume.png',
  resumeFileName: 'Rahul_Kumar_Resume.pdf',
  profileImage: '/images/rahul-profile.png',
  profileCutout: '/images/rahul-cutout.png',
  heroChapters: [
    {
      index: '01',
      angle: 'front' as const,
      image: '/images/rahul-cutout.png',
      eyebrow: "HI, I'M RAHUL KUMAR",
      line1: 'CREATIVE',
      line2: 'DEVELOPER',
      sideLabel: 'FRONTEND & UI MOTION',
      sideDescription:
        'Crafting responsive, animation-driven web experiences with clean semantic structure and modern motion choreography.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'GSAP'],
    },
    {
      index: '02',
      angle: 'left' as const,
      image: '/images/rahul-left.png',
      eyebrow: "HI, I'M RAHUL KUMAR",
      line1: 'PYTHON &',
      line2: 'DATA ANALYTICS',
      sideLabel: 'SQL · PANDAS · POWER BI',
      sideDescription:
        'Cleaning 3,900+ records, solving SQL business questions and visualizing $233K in purchases inside interactive dashboards.',
      skills: ['Python', 'MySQL', 'Pandas', 'NumPy', 'Power BI', 'Excel'],
    },
    {
      index: '03',
      angle: 'back' as const,
      image: '/images/rahul-back.png',
      eyebrow: "HI, I'M RAHUL KUMAR",
      line1: 'AI / ML',
      line2: 'EXPLORER',
      sideLabel: 'APPLIED AI & GEN-AI',
      sideDescription:
        'B.Tech AI & ML student building intelligent assistants — including YOLO + Gemini medical bots and career guidance apps.',
      skills: ['AI / ML', 'YOLO', 'Gemini AI', 'DistilGPT-2', 'Streamlit'],
    },
    {
      index: '04',
      angle: 'right' as const,
      image: '/images/rahul-right.png',
      eyebrow: "HI, I'M RAHUL KUMAR",
      line1: 'TOOLS &',
      line2: 'WORKFLOWS',
      sideLabel: 'DEV & DATA TOOLING',
      sideDescription:
        'Maintaining structured codebases, reproducible data notebooks and streamlined SQLAlchemy database pipelines.',
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter', 'Anaconda', 'SQLAlchemy'],
    },
  ],
  education: {
    institution: 'Narsimha Reddy Engineering College',
    degree: 'Bachelor of Technology',
    branch: 'Artificial Intelligence and Machine Learning',
    period: '2022–2026',
    cgpa: '7.58',
    location: 'Hyderabad, India',
  },
  introParagraphs: [
    'I am Rahul Kumar, a technology enthusiast passionate about building responsive web experiences, exploring data-driven solutions and developing practical applications using Python, SQL and modern technologies.',
    'I enjoy transforming ideas into functional applications, extracting meaningful insights from data and continuously learning emerging technologies.',
    'My interests span web development, data analytics, artificial intelligence and software innovation.',
  ],
  aboutPillars: [
    {
      id: 'web-dev',
      title: 'Web Development',
      description:
        'Building responsive websites, interactive interfaces and visually engaging digital experiences.',
      highlights: ['HTML5 & CSS3', 'JavaScript', 'GSAP & Scroll Effects'],
    },
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      description:
        'Working with Python, SQL, Pandas and Power BI to clean, analyze and visualize data.',
      highlights: ['Pandas & NumPy', 'MySQL & Window Functions', 'Power BI Dashboards'],
    },
    {
      id: 'ai-ml',
      title: 'Artificial Intelligence',
      description:
        'Exploring AI/ML fundamentals and building practical intelligent applications.',
      highlights: ['Applied Python', 'Generative AI', 'AI-Assisted Workflows'],
    },
  ],
  stats: [
    {
      value: 3900,
      suffix: '+',
      label: 'Records Analyzed',
      context: 'Customer Shopping Behavior project',
    },
    {
      value: 15,
      suffix: '+',
      label: 'Events Organized',
      context: 'President, MATHnify Club',
    },
    {
      value: 95,
      suffix: '+',
      label: 'Lighthouse Score',
      context: 'Rahul EduHub project',
    },
  ],
} as const

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const
