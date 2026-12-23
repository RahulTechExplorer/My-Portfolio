export interface ExperienceItem {
  id: string
  role: string
  organization: string
  duration: string
  type: 'Internship' | 'Academic & Practice'
  location?: string
  summary: string
  points: string[]
  technologies: string[]
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'techsaksham-ai-intern',
    role: 'AI Intern',
    organization: 'TechSaksham — Microsoft & SAP CSR Initiative, Edunet Foundation',
    duration: '1 Month',
    type: 'Internship',
    summary:
      'Completed the applied "AI: Transformative Learning" internship program focused on practical AI concepts and Python.',
    points: [
      'Participated in the AI: Transformative Learning program.',
      'Developed applied AI and problem-solving knowledge.',
      'Worked with Python during practical learning activities.',
    ],
    technologies: ['Python', 'Applied AI', 'Problem Solving'],
  },
  {
    id: 'jyestha-web-intern',
    role: 'Web Development Intern',
    organization: 'Jyestha Corporate Entity',
    duration: '1 Month',
    type: 'Internship',
    summary:
      'Contributed to webpage layout and styling improvements in collaboration with the team.',
    points: [
      'Worked on webpage layout and styling.',
      'Implemented HTML and CSS improvements.',
      'Collaborated with the team to improve web interfaces.',
    ],
    technologies: ['HTML5', 'CSS3', 'Web Layouts'],
  },
  {
    id: 'academic-experience',
    role: 'Hands-on Academic Experience',
    organization: 'B.Tech Coursework, Projects & Self-Directed Practice',
    duration: '2022–2026',
    type: 'Academic & Practice',
    location: 'Hyderabad, India',
    summary:
      'Consistent project-based learning across SQL, Python analytics, BI dashboards and modern animated web development.',
    points: [
      'Developed SQL skills through practical database exercises (DDL, DML, joins and window functions).',
      'Prepared and transformed 3,900 records using Pandas for analysis.',
      'Built an interactive Power BI dashboard analyzing $233K in purchases with KPI cards, charts and slicers.',
      'Developed responsive websites with modern animation libraries including GSAP, Locomotive Scroll and Scroll.js.',
    ],
    technologies: ['MySQL', 'Pandas', 'Power BI', 'HTML5', 'CSS3', 'JavaScript', 'GSAP'],
  },
]
