import { useState, useEffect, useMemo } from 'react';
import { getProjects } from '../services/projectService';

export const DEFAULT_PROJECTS = [
  {
    id: 'connecthub',
    title: 'ConnectHub Social Platform',
    name: 'ConnectHub Social Platform',
    category: 'Web Application',
    tagline: 'Real-time social networking hub with encrypted messaging, post feeds, and live notifications.',
    description: 'Full-stack social platform featuring real-time WebSocket and Firebase sync, secure user authentication, encrypted messaging, and optimistic UI updates for sub-100ms perceived latency.',
    details: 'Full-stack social platform featuring real-time WebSocket and Firebase sync, secure user authentication, encrypted messaging, interactive post feeds, and optimistic UI updates for seamless user experiences.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourusername/connecthub',
    liveDemo: 'https://connecthub-demo.web.app',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Node.js'],
    languages: 'React, Firebase, Tailwind CSS',
    featured: true,
    status: 'Completed',
    year: '2026'
  },
  {
    id: 'portfolio-xr',
    title: '3D Portfolio XR',
    name: '3D Portfolio XR',
    category: '3D Experience',
    tagline: 'Immersive interactive 3D WebGL space with dynamic orb physics and particle shaders.',
    description: 'Immersive 3D interactive web portfolio built with Three.js, React, and Framer Motion featuring dynamic orb particle physics.',
    details: 'Immersive 3D interactive web portfolio built with Three.js, React, and Framer Motion featuring dynamic orb particle physics.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    img: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourusername/portfolio-xr',
    liveDemo: 'https://portfolio-xr-demo.web.app',
    technologies: ['React', 'Three.js', 'Framer Motion', 'WebGL'],
    languages: 'React, Three.js, GSAP',
    featured: true,
    status: 'Completed',
    year: '2026'
  },
  {
    id: 'flowboard-ai',
    title: 'FlowBoard AI Task Manager',
    name: 'FlowBoard AI Task Manager',
    category: 'AI Architecture',
    tagline: 'Intelligent AI-driven productivity taskboard with auto-prioritization and smart Kanban workflows.',
    description: 'AI-driven task management system featuring OpenAI API integration, dynamic priority scoring algorithms, and automated Kanban workflows that delivered a 40% productivity improvement.',
    details: 'AI-driven task management system featuring OpenAI API integration, dynamic priority scoring algorithms, and automated Kanban workflows that delivered a 40% productivity improvement in sprint planning.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourusername/flowboard-ai',
    liveDemo: 'https://flowboard-ai.web.app',
    technologies: ['React', 'Python', 'OpenAI API', 'FastAPI'],
    languages: 'React, Python, OpenAI API',
    featured: true,
    status: 'Completed',
    year: '2025'
  },
  {
    id: 'weathervue-3d',
    title: 'WeatherVue 3D',
    name: 'WeatherVue 3D',
    category: 'Real-Time Analytics',
    tagline: 'Interactive 3D planetary globe with live meteorological radar and hyper-local forecasts.',
    description: 'Interactive weather visualization platform featuring a high-performance 3D WebGL globe, precise browser geolocation tracking, and real-time OpenWeather API integration for hyper-local meteorological forecasts.',
    details: 'Interactive weather visualization platform featuring a high-performance 3D WebGL globe, precise browser geolocation tracking, and real-time OpenWeather API integration for hyper-local meteorological forecasts.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourusername/weathervue',
    liveDemo: 'https://weathervue.web.app',
    technologies: ['JavaScript', 'Three.js', 'OpenWeather API', 'CSS3'],
    languages: 'JavaScript, OpenWeather API',
    featured: false,
    status: 'Completed',
    year: '2025'
  },
  {
    id: 'exam-pro',
    title: 'Exam Pro',
    name: 'Exam Pro',
    category: 'Full Stack Platform',
    tagline: 'Next-gen online assessment platform with AI tab-switch monitoring and real-time proctoring.',
    description: 'Exam Pro is a robust, highly secure online assessment platform engineered for modern educational institutions. It features an intelligent proctoring system with tab-switch detection and real-time monitoring to ensure academic integrity.',
    details: 'Exam Pro is a robust, highly secure online assessment platform engineered for modern educational institutions. It features an intelligent proctoring system with tab-switch detection and real-time monitoring to ensure academic integrity. For educators, it offers a comprehensive dashboard to effortlessly manage quizzes, analyze student performance metrics, and generate detailed reports.',
    image: '/image/exam-pro-preview.png',
    img: '/image/exam-pro-preview.png',
    github: 'https://github.com/yourusername/exam-pro',
    liveDemo: 'https://exam-pro.web.app',
    technologies: ['TypeScript', 'React', 'Tailwind', 'Node.js'],
    languages: 'TypeScript, React, Tailwind, Node.js',
    featured: true,
    status: 'Completed',
    year: '2026'
  },
  {
    id: 'show-all-collection',
    title: 'SHOW ALL COLLECTION',
    name: 'SHOW ALL COLLECTION',
    category: 'Showcase',
    tagline: 'Browse the complete numbered catalog of applications, 3D graphics, and AI systems.',
    description: 'Browse the complete catalogue of full-stack web applications, AI models, UI/UX systems, and open-source tools with numbered index.',
    details: 'Browse the complete catalogue of full-stack web applications, AI models, UI/UX systems, and open-source tools with numbered index.',
    image: '/image/show-all-card-bg.png',
    img: '/image/show-all-card-bg.png',
    github: '#',
    liveDemo: '#',
    technologies: ['React', 'Node.js', 'Python', 'Three.js'],
    languages: 'Full Stack, AI, 3D Web',
    featured: true,
    status: 'Collection',
    year: '2026',
    isShowAllCard: true
  }
];

export const ALL_PROJECTS_CATALOG = [
  {
    id: 'connecthub',
    title: 'ConnectHub Social Platform',
    name: 'ConnectHub Social Platform',
    category: 'Web',
    tagline: 'Global Real-Time Social & Networking Hub',
    description: 'Full-stack social platform featuring real-time WebSocket and Firebase sync, secure user authentication, encrypted messaging, and optimistic UI updates for sub-100ms perceived latency.',
    details: 'Full-stack social platform featuring real-time WebSocket and Firebase sync, secure user authentication, encrypted messaging, interactive post feeds, and optimistic UI updates for seamless user experiences.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/connecthub',
    liveDemo: 'https://connecthub-demo.web.app',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Node.js'],
    featured: true
  },
  {
    id: 'portfolio-xr',
    title: '3D Portfolio XR',
    name: '3D Portfolio XR',
    category: 'UI/UX',
    tagline: 'Immersive 3D Interactive WebGL Experience',
    description: 'Immersive 3D interactive web portfolio built with Three.js, React, and Framer Motion featuring dynamic orb particle physics.',
    details: 'Immersive 3D interactive web portfolio built with Three.js, React, and Framer Motion featuring dynamic orb particle physics.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/portfolio-xr',
    liveDemo: 'https://portfolio-xr-demo.web.app',
    technologies: ['React', 'Three.js', 'Framer Motion', 'WebGL'],
    featured: false
  },
  {
    id: 'flowboard-ai',
    title: 'FlowBoard AI Task Manager',
    name: 'FlowBoard AI Task Manager',
    category: 'AI',
    tagline: 'Smart AI Task Management & Kanban Engine',
    description: 'AI-driven task management system featuring OpenAI API integration, dynamic priority scoring algorithms, and automated Kanban workflows that delivered a 40% productivity improvement.',
    details: 'AI-driven task management system featuring OpenAI API integration, dynamic priority scoring algorithms, and automated Kanban workflows that delivered a 40% productivity improvement in sprint planning.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/flowboard-ai',
    liveDemo: 'https://flowboard-ai.web.app',
    technologies: ['React', 'Python', 'OpenAI API', 'FastAPI'],
    featured: false
  },
  {
    id: 'weathervue-3d',
    title: 'WeatherVue 3D',
    name: 'WeatherVue 3D',
    category: 'Web',
    tagline: 'Real-Time 3D Weather Analytics & Globe Forecast',
    description: 'Interactive weather visualization platform featuring a high-performance 3D WebGL globe, precise browser geolocation tracking, and real-time OpenWeather API integration for hyper-local meteorological forecasts.',
    details: 'Interactive weather visualization platform featuring a high-performance 3D WebGL globe, precise browser geolocation tracking, and real-time OpenWeather API integration for hyper-local meteorological forecasts.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/weathervue',
    liveDemo: 'https://weathervue.web.app',
    technologies: ['JavaScript', 'Three.js', 'OpenWeather API', 'CSS3'],
    featured: false
  },
  {
    id: 'exam-pro',
    title: 'Exam Pro',
    name: 'Exam Pro',
    category: 'Web',
    tagline: 'Next-Gen Online Assessment & Proctoring System',
    description: 'Exam Pro is a robust, highly secure online assessment platform engineered for modern educational institutions. It features an intelligent proctoring system with tab-switch detection and real-time monitoring to ensure academic integrity.',
    details: 'Exam Pro is a robust, highly secure online assessment platform engineered for modern educational institutions. It features an intelligent proctoring system with tab-switch detection and real-time monitoring to ensure academic integrity. For educators, it offers a comprehensive dashboard to effortlessly manage quizzes, analyze student performance metrics, and generate detailed reports.',
    image: '/image/exam-pro-preview.png',
    img: '/image/exam-pro-preview.png',
    github: 'https://github.com/yourusername/exam-pro',
    liveDemo: 'https://exam-pro.web.app',
    technologies: ['TypeScript', 'React', 'Tailwind', 'Node.js'],
    featured: false
  },
  {
    id: 'ai-creative-bot',
    title: 'AI Creative Suite & Design Bot',
    name: 'AI Creative Suite & Design Bot',
    category: 'AI',
    tagline: 'Intelligent Generative UI & Design Tokens System',
    description: 'Intelligent AI design automation assistant generating UI layouts, design tokens, vector assets, and responsive frontend code from natural language prompts.',
    details: 'Intelligent AI design automation assistant generating UI layouts, design tokens, vector assets, and responsive frontend code from natural language prompts.',
    image: '/image/all-projects-robot.png',
    img: '/image/all-projects-robot.png',
    github: 'https://github.com/yourusername/ai-creative-bot',
    liveDemo: 'https://ai-design-bot.web.app',
    technologies: ['Python', 'PyTorch', 'React', 'Figma API'],
    featured: false
  },
  {
    id: 'socialpulse-analytics',
    title: 'SocialPulse Dashboard',
    name: 'SocialPulse Dashboard',
    category: 'Web',
    tagline: 'Real-Time Social Metrics & Sentiment Analytics',
    description: 'Real-time social media metrics dashboard tracking engagement analytics, sentiment scores, and campaign ROI.',
    details: 'Real-time social media metrics dashboard tracking engagement analytics, sentiment scores, and campaign ROI.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/socialpulse',
    liveDemo: 'https://socialpulse-analytics.web.app',
    technologies: ['React', 'Express.js', 'Chart.js', 'MongoDB'],
    featured: false
  },
  {
    id: 'artgenius-ai',
    title: 'ArtGenius Image Generator',
    name: 'ArtGenius Image Generator',
    category: 'AI',
    tagline: 'Generative AI Text-to-Art Pipeline & Style Controls',
    description: 'Generative AI web application transforming text prompts into high-resolution digital artwork with style controls.',
    details: 'Generative AI web application transforming text prompts into high-resolution digital artwork with style controls.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/artgenius',
    liveDemo: 'https://artgenius.web.app',
    technologies: ['Python', 'Flask', 'React', 'Stable Diffusion'],
    featured: false
  },
  {
    id: 'ecomart-3d',
    title: '3D EcoMart Store',
    name: '3D EcoMart Store',
    category: 'Web',
    tagline: 'Sustainable 3D E-Commerce with Interactive Viewer',
    description: 'Eco-friendly e-commerce platform with interactive 3D product view and cart management.',
    details: 'Eco-friendly e-commerce platform with interactive 3D product view and cart management.',
    image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80',
    img: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yourusername/ecomart',
    liveDemo: 'https://ecomart.web.app',
    technologies: ['React', 'Three.js', 'Stripe', 'Node.js'],
    featured: false
  }
];

export const useProjects = () => {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchProjectsData = async () => {
      try {
        setLoading(true);
        const data = await getProjects();
        if (isMounted) {
          if (data && data.length > 0) {
            setProjects(data);
          } else {
            setProjects(DEFAULT_PROJECTS);
          }
        }
      } catch (err) {
        if (isMounted) {
          setProjects(DEFAULT_PROJECTS);
          setError(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjectsData();

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredProjects = useMemo(() => {
    return projects.filter((p) => p.featured);
  }, [projects]);

  return { projects, featuredProjects, allCatalog: ALL_PROJECTS_CATALOG, loading, error };
};
