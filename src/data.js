export const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

export const HERO_PHRASES = [
  'Software Engineer',
  'Full-Stack Developer',
  'React & Spring Boot',
  'Problem Solver',
]

export const STATS = [
  { num: '6+',    label: 'Full-Stack Features' },
  { num: '35%',   label: 'Query Optimisation' },
  { num: '97.2%', label: 'ML Accuracy' },
  { num: '50%',   label: 'CI/CD Speedup' },
]

export const SKILLS = [
  { cat: 'Frontend',        tags: ['React JS','Angular','TypeScript','JavaScript ES6','Tailwind CSS','Material UI','HTML5','CSS3','Bootstrap'] },
  { cat: 'Backend',         tags: ['Node.js','Spring Boot','Express.js','REST APIs','Java'] },
  { cat: 'Database & Cloud',tags: ['MongoDB','MySQL','MongoDB Atlas'] },
  { cat: 'Tools & Practices',tags: ['Git','GitHub','Jira','Trello','CI/CD','Agile','OOP','Testing'] },
  { cat: 'Languages',       tags: ['JavaScript','TypeScript','Java','C','Python'] },
  { cat: 'Data & AI',       tags: ['XGBoost','Flask','ApexCharts','Jasper Reports','React Leaflet'] },
]

export const EXPERIENCE = [
  {
    company: 'Nimbus Venture',
    role: 'Trainee Software Engineer',
    period: 'Jan 2024 — Jul 2024',
    points: [
      'Developed 6+ full-stack features using Angular, Spring Boot REST APIs, and MySQL for a hotel management system.',
      'Designed and implemented 8 RESTful API endpoints with robust validation and error handling.',
      'Built responsive UI components with Material UI ensuring cross-browser compatibility.',
      'Implemented real-time data visualisation dashboards using ApexCharts for admin monitoring.',
      'Generated 5+ Java/Jasper reports for operational analytics and inventory tracking.',
      'Optimised database queries — reduced execution time by 35%.',
      'Integration testing across 4 modules, identifying and resolving 20+ bugs.',
      'Implemented CI/CD pipeline configurations reducing manual deployment time by 50%.',
      'Collaborated in a 3-member Agile team using Jira for sprint planning.',
    ],
  },
]

export const PROJECTS = [
  {
    num: '01',
    title: 'Demand Prediction & Inventory Optimisation',
    desc: 'Final year AI research project. Intelligent retail management system with machine learning models achieving 97.2% accuracy — reducing inventory waste and improving operational efficiency.',
    stack: ['Python','XGBoost','Flask','Machine Learning','AI'],
    featured: true,
    github: 'https://github.com/bmkl23',
  },
  {
    num: '02',
    title: 'Real-Time Taxi Management Module',
    desc: 'WebSocket-based live tracking, automatic driver assignment, route optimisation with React Leaflet, and billing engine with 99.5% accuracy. Live admin dashboard for concurrent bookings.',
    stack: ['React','Node.js','MongoDB','WebSocket','React Leaflet','Tailwind'],
    github: 'https://github.com/bmkl23',
  },
  {
    num: '03',
    title: 'Vehicle Parking System',
    desc: 'Full-stack hotel parking app with automatic slot allocation and real-time status updates for vehicle owners and admin gatekeepers. Cloud data via MongoDB Atlas.',
    stack: ['React','Node.js','MongoDB Atlas','Tailwind','Material UI'],
    github: 'https://github.com/bmkl23',
  },
  {
    num: '04',
    title: 'E-Commerce Platform',
    desc: 'Multi-role buying & selling platform for buyers, traders, and administrators. Full product catalogue with search/filtering and REST API endpoints for transactions.',
    stack: ['React','Node.js','Express','MongoDB','REST API'],
    github: 'https://github.com/bmkl23',
  },
  {
    num: '05',
    title: 'Bus Management System',
    desc: 'Track and manage 10+ bus routes. Angular UI for real-time monitoring, Spring Boot APIs, ApexCharts visualisations, and 6+ Jasper reports for fleet analytics.',
    stack: ['Spring Boot','Angular','MySQL','ApexCharts','Jasper'],
    github: 'https://github.com/bmkl23',
  },
  {
    num: '06',
    title: 'Transportation Management System',
    desc: 'Resource distribution across main and branch warehouses with Angular UI for inventory tracking and Spring Boot RESTful services for warehouse operations.',
    stack: ['Spring Boot','Angular','MySQL','REST API'],
    github: 'https://github.com/bmkl23',
  },
  {
    num: '07',
    title: 'Smart Cupboard',
    desc: 'Embedded systems project — C-based control logic for the ATMEGA32 microcontroller with hardware-software integration, testing, and validation at 99% accuracy.',
    stack: ['C','ATMEGA32','Embedded Systems','Hardware'],
    github: 'https://github.com/bmkl23',
  },
]

export const EDUCATION = [
  {
    period: '2020 — 2025',
    degree: 'BSc (Hons) in Information Technology & Management',
    school: 'University of Moratuwa',
    detail: 'Software Design · Full Stack Development · Database Management · Data Analytics · Web Technologies · QA',
    highlights: null,
  },
  {
    period: '2018 — 2020',
    degree: 'GCE Advanced Level',
    school: 'Royal College, Polonnaruwa',
    detail: null,
    highlights: [
      { label: 'Results', value: 'AAB' },
      { label: 'Z Score', value: '1.597' },
      { label: 'District Rank', value: '#10' },
    ],
  },
]

export const CONTACT = [
  { icon: '✉', label: 'Email',    value: 'kbasnayake2000@gmail.com', href: 'mailto:kbasnayake2000@gmail.com' },
  { icon: 'in', label: 'LinkedIn', value: 'bmkl-basnayake',           href: 'https://linkedin.com/in/bmkl-basnayake' },
  { icon: '◎', label: 'GitHub',   value: 'github.com/bmkl23',         href: 'https://github.com/bmkl23' },
  { icon: '⌘', label: 'Phone',    value: '+94 76 4955879',            href: 'tel:+94764955879' },
]
