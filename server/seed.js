const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Internship = require('./models/Internship');
const Achievement = require('./models/Achievement');
const Education = require('./models/Education');

// ─── Skills (4 categories) ───────────────────────────────────────────
const skillsData = [
  {
    categoryId: 'frontend',
    title: 'Frontend',
    iconKey: 'code',
    skills: [
      { name: 'HTML5', icon: 'html5', level: 95, color: '#E34F26' },
      { name: 'CSS3', icon: 'css3', level: 90, color: '#1572B6' },
      { name: 'JavaScript', icon: 'javascript', level: 85, color: '#F7DF1E' },
      { name: 'Bootstrap', icon: 'bootstrap', level: 80, color: '#7952B3' },
      { name: 'React', icon: 'react', level: 75, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: 'tailwind', level: 75, color: '#06B6D4' }
    ]
  },
  {
    categoryId: 'ui-ux-tools',
    title: 'UI/UX & Tools',
    iconKey: 'design',
    skills: [
      { name: 'Figma', icon: 'figma', level: 85, color: '#F24E1E' },
      { name: 'Git & GitHub', icon: 'git', level: 80, color: '#F05032' },
      { name: 'VS Code', icon: 'vscode', level: 90, color: '#007ACC' },
      { name: 'Postman', icon: 'postman', level: 75, color: '#FF6C37' }
    ]
  },
  {
    categoryId: 'backend-db',
    title: 'Backend & Database',
    iconKey: 'backend',
    skills: [
      { name: 'Node.js', icon: 'nodejs', level: 75, color: '#339933' },
      { name: 'Express.js', icon: 'express', level: 70, color: '#38BDF8' },
      { name: 'MongoDB', icon: 'mongodb', level: 70, color: '#47A248' },
      { name: 'Firebase', icon: 'firebase', level: 75, color: '#FFCA28' }
    ]
  },
  {
    categoryId: 'programming',
    title: 'Programming Languages',
    iconKey: 'terminal',
    skills: [
      { name: 'Python', icon: 'python', level: 80, color: '#3776AB' },
      { name: 'Java', icon: 'java', level: 75, color: '#5382A1' },
      { name: 'C++', icon: 'cplusplus', level: 70, color: '#00599C' }
    ]
  }
];

// ─── Projects (6 projects) ──────────────────────────────────────────
const projectsData = [
  {
    title: 'ConnectHub Social Platform',
    name: 'ConnectHub Social Platform',
    category: 'Web',
    description: 'Modern full-stack social networking platform featuring real-time messaging, post feeds, user profiles, and interactive notifications.',
    details: 'Modern full-stack social networking platform featuring real-time messaging, post feeds, user profiles, and interactive notifications.',
    image: 'https://picsum.photos/id/20/600/400',
    img: 'https://picsum.photos/id/20/600/400',
    github: 'https://github.com/yourusername/connecthub',
    liveDemo: 'https://connecthub-demo.web.app',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Node.js'],
    languages: 'React, Firebase, Tailwind CSS',
    featured: true,
    status: 'Completed',
    year: '2026',
    screenshots: ['https://picsum.photos/id/20/600/400', 'https://picsum.photos/id/26/600/400'],
    features: ['Firebase Authentication & Security Rules', 'Real-time Firestore Database sync', 'Responsive Glassmorphism Dashboard UI', 'Media uploads via Firebase Storage']
  },
  {
    title: '3D Portfolio XR',
    name: '3D Portfolio XR',
    category: 'UI/UX',
    description: 'Immersive 3D interactive web portfolio built with Three.js, React, and Framer Motion.',
    details: 'Immersive 3D interactive web portfolio built with Three.js, React, and Framer Motion featuring dynamic orb particle physics.',
    image: 'https://picsum.photos/id/26/600/400',
    img: 'https://picsum.photos/id/26/600/400',
    github: 'https://github.com/yourusername/portfolio-xr',
    liveDemo: 'https://portfolio-xr-demo.web.app',
    technologies: ['React', 'Three.js', 'Framer Motion', 'WebGL'],
    languages: 'React, Three.js, GSAP',
    featured: true,
    status: 'Completed',
    year: '2026',
    screenshots: ['https://picsum.photos/id/26/600/400'],
    features: ['Interactive 3D WebGL Scene & Lighting', 'Particle system animations', 'Smooth scroll-triggered camera control']
  },
  {
    title: 'FlowBoard AI Task Manager',
    name: 'FlowBoard AI Task Manager',
    category: 'AI',
    description: 'Smart AI-assisted productivity taskboard that auto-prioritizes tickets using OpenAI APIs.',
    details: 'Smart AI-assisted productivity taskboard that auto-prioritizes tickets using OpenAI APIs and smart Kanban workflows.',
    image: 'https://picsum.photos/id/1/600/400',
    img: 'https://picsum.photos/id/1/600/400',
    github: 'https://github.com/yourusername/flowboard-ai',
    liveDemo: 'https://flowboard-ai.web.app',
    technologies: ['React', 'Python', 'OpenAI API', 'FastAPI'],
    languages: 'React, Python, OpenAI API',
    featured: true,
    status: 'Completed',
    year: '2025',
    screenshots: ['https://picsum.photos/id/1/600/400'],
    features: ['Automated Task Summarization & Estimates', 'Kanban Drag-and-Drop Interface', 'Team Collaboration & Role-Based Access']
  },
  {
    title: 'WeatherVue 3D',
    name: 'WeatherVue 3D',
    category: 'Web',
    description: 'Real-time weather analytics application featuring interactive 3D globe visualizations.',
    details: 'Real-time weather analytics application featuring interactive 3D globe visualizations and hyper-local forecasting APIs.',
    image: 'https://picsum.photos/id/29/600/400',
    img: 'https://picsum.photos/id/29/600/400',
    github: 'https://github.com/yourusername/weathervue',
    liveDemo: 'https://weathervue.web.app',
    technologies: ['JavaScript', 'Three.js', 'OpenWeather API', 'CSS3'],
    languages: 'JavaScript, OpenWeather API',
    featured: false,
    status: 'Completed',
    year: '2025',
    screenshots: ['https://picsum.photos/id/29/600/400'],
    features: ['3D Globe Geo-location search', 'Live weather radar & 7-day forecasts', 'Offline Caching & PWA support']
  },
  {
    title: 'SocialPulse Dashboard',
    name: 'SocialPulse Dashboard',
    category: 'Web',
    description: 'Real-time social media metrics dashboard tracking engagement analytics.',
    details: 'Real-time social media metrics dashboard tracking engagement analytics, sentiment scores, and campaign ROI.',
    image: 'https://picsum.photos/id/91/600/400',
    img: 'https://picsum.photos/id/91/600/400',
    github: 'https://github.com/yourusername/socialpulse',
    liveDemo: 'https://socialpulse-analytics.web.app',
    technologies: ['React', 'Express.js', 'Chart.js', 'MongoDB'],
    languages: 'React, Express, Chart.js',
    featured: false,
    status: 'In Progress',
    year: '2026',
    screenshots: ['https://picsum.photos/id/91/600/400'],
    features: ['Interactive Chart.js visualizations', 'Real-time WebSocket data updates', 'Exportable CSV and PDF reports']
  },
  {
    title: 'ArtGenius Image Generator',
    name: 'ArtGenius Image Generator',
    category: 'AI',
    description: 'Generative AI web application transforming text prompts into high-resolution digital artwork.',
    details: 'Generative AI web application transforming text prompts into high-resolution digital artwork with style controls.',
    image: 'https://picsum.photos/id/42/600/400',
    img: 'https://picsum.photos/id/42/600/400',
    github: 'https://github.com/yourusername/artgenius',
    liveDemo: 'https://artgenius.web.app',
    technologies: ['Python', 'Flask', 'React', 'Stable Diffusion'],
    languages: 'Python, Flask, React',
    featured: false,
    status: 'Completed',
    year: '2025',
    screenshots: ['https://picsum.photos/id/42/600/400'],
    features: ['Prompt Optimization & Negative Prompting', 'Image gallery with download presets', 'Fast AI inference pipeline']
  }
];

// ─── Achievements (5 entries) ───────────────────────────────────────
const achievementsData = [
  {
    name: 'MERN Stack Web Development',
    title: 'MERN Stack Specialization',
    category: 'Certifications',
    desc: 'Certified in Full Stack Web Development covering React.js, Node.js, Express, and MongoDB.',
    certImg: 'https://picsum.photos/id/180/600/400',
    certName: 'MERN Stack Certificate',
    workingDetails: 'Built production-ready web applications, REST APIs, and state-managed frontends.',
    badge: 'Certification'
  },
  {
    name: 'JavaScript (ES6+) & Python Programming',
    title: 'JavaScript & Python Certifications',
    category: 'Certifications',
    desc: 'Completed certifications in modern JavaScript development and Python programming fundamentals.',
    certImg: 'https://picsum.photos/id/119/600/400',
    certName: 'JS & Python Certificate',
    workingDetails: 'Mastered async programming, data structures, OOP concepts, and algorithm fundamentals.',
    badge: 'Certification'
  },
  {
    name: 'Problem Solving & Algorithmic Practice',
    title: 'Coding Achievements',
    category: 'Coding Achievements',
    desc: 'Active problem solver on LeetCode and HackerRank, focusing on Data Structures & Algorithms.',
    certImg: 'https://picsum.photos/id/60/600/400',
    certName: 'Problem Solving Badge',
    workingDetails: 'Practicing array manipulation, dynamic programming, searching/sorting algorithms, and graph theory.',
    badge: 'Coding'
  },
  {
    name: 'AI Learning & Generative Tech',
    title: 'Technical Highlights',
    category: 'Technical Achievements',
    desc: 'Exploring Python, Generative AI, OpenAI APIs, and machine learning fundamentals.',
    certImg: 'https://picsum.photos/id/96/600/400',
    certName: 'AI Learning Milestone',
    workingDetails: 'Developing AI-assisted web utilities, prompt engineering workflows, and 3D web graphics.',
    badge: 'Technical'
  },
  {
    name: 'Technical Workshops & Hackathons',
    title: 'Workshops & Hackathons',
    category: 'Hackathons & Workshops',
    desc: 'Participated in hands-on technical workshops and collegiate hackathons focused on web innovations.',
    certImg: 'https://picsum.photos/id/201/600/400',
    certName: 'Workshop Certificate',
    workingDetails: 'Collaborated with peer developer teams to build rapid prototypes under time constraints.',
    badge: 'Workshop'
  }
];

// ─── Internships (2 entries) ────────────────────────────────────────
const internshipsData = [
  {
    role: 'Full Stack Developer Intern',
    title: 'Full Stack Developer Intern',
    company: 'ABC Technologies',
    duration: 'June 2026 – July 2026',
    location: 'Remote',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Firebase'],
    certificateUrl: 'https://drive.google.com',
    certImg: 'https://picsum.photos/id/180/600/400'
  },
  {
    role: 'Web Development Intern',
    title: 'Web Development Intern',
    company: 'Tech Solutions Inc.',
    duration: 'May 2026 – June 2026',
    location: 'Remote / Coimbatore, India',
    technologies: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Git'],
    certificateUrl: 'https://drive.google.com',
    certImg: 'https://picsum.photos/id/119/600/400'
  }
];

// ─── Education (2 entries) ──────────────────────────────────────────
const educationData = [
  {
    institution: 'High School',
    details: 'Velammal Matric | 2017-2019',
    score: 'Percentage: 94%',
    icon: 'fas fa-school',
    color: '#3B82F6'
  },
  {
    institution: 'College',
    details: 'Anna University | B.E CSE',
    score: 'CGPA: 8.9 (2023)',
    icon: 'fas fa-university',
    color: '#38BDF8'
  }
];

// ─── Seed Function ──────────────────────────────────────────────────
const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB Host:', mongoose.connection.host);
    console.log('Database Name:', mongoose.connection.name);

    // Clear existing data
    await Skill.deleteMany({});
    await Project.deleteMany({});
    await Achievement.deleteMany({});
    await Internship.deleteMany({});
    await Education.deleteMany({});

    // Insert new data
    await Skill.insertMany(skillsData);
    await Project.insertMany(projectsData);
    await Achievement.insertMany(achievementsData);
    await Internship.insertMany(internshipsData);
    await Education.insertMany(educationData);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
