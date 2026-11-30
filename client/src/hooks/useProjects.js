import { useState, useEffect, useMemo } from 'react';
import { getProjects } from '../services/projectService';

export const DEFAULT_PROJECTS = [
  {
    id: 'meditrakic_ai',
    title: 'MediTrack AI – Smart Medicine Tracker',
    name: 'MediTrack AI',
    category: 'AI / Healthcare',
    tagline: 'Intelligent Medicine Management & Expiry Monitoring',
    description:
      'MediTrack AI is an intelligent medicine management application designed to help users organize medications, monitor expiry dates, and receive timely reminders. It helps improve medicine management through smart notifications, inventory tracking, and an intuitive user interface.',
    details: [
      'Medicine inventory management.',
      'Medicine expiry date monitoring.',
      'Smart expiry reminders.',
      'Dashboard for tracking medicines.',
      'Medicine stock management.',
      'AI-assisted healthcare management features.',
    ],
    image: '/image/meditrack-ai.jpg',
    img: '/image/meditrack-ai.jpg',
    github: 'https://github.com/sundarasamy2005-bit/MediTrack_AI',
    liveDemo: 'https://meditrack-frontend-nxe4.onrender.com',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'AI', 'Tailwind CSS'],
    languages: 'React, TypeScript, Node.js, Express.js, MongoDB, AI, Tailwind CSS',
    featured: true,
    status: 'Completed',
    year: '2026',
  },
  {
    id: 'grocery_booking_system',
    title: 'LocalGrocery – Online Grocery Booking System',
    name: 'LocalGrocery',
    category: 'Full Stack / E-Commerce',
    tagline: 'Fresh Groceries, Convenient Local Shopping',
    description:
      'LocalGrocery is a full-stack online grocery booking platform that connects customers with local grocery stores. Customers can browse products, add items to their cart, place orders, and manage their delivery addresses, while shop owners manage products, inventory, orders, and sales through a dedicated dashboard.',
    details: [
      'Online grocery product browsing.',
      'Cart and checkout functionality.',
      'Customer order management.',
      'Shop owner dashboard.',
      'Product and inventory management.',
      'Sales and order analytics.',
      'Authentication and secure user management.',
      'Responsive web and mobile-friendly interface.',
    ],
    image: '/image/grocery-booking.jpg',
    img: '/image/grocery-booking.jpg',
    github: 'https://github.com/sundarasamy2005-bit/Grocery_Booking_System',
    liveDemo: 'https://grocery-storefront.onrender.com',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Authentication'],
    languages: 'React, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase Authentication',
    featured: true,
    status: 'Completed',
    year: '2026',
  },
  {
    id: 'e_commerce',
    title: 'StyleHub – Modern Online Shopping Platform',
    name: 'StyleHub',
    category: 'E-Commerce / Full Stack',
    tagline: 'Discover Your Style, Shop Smarter',
    description:
      'StyleHub is a modern e-commerce shopping platform built to provide a seamless online shopping experience. It enables users to explore products, manage their shopping carts, authenticate securely, and interact with an intuitive and responsive shopping interface.',
    details: [
      'Product browsing and product details.',
      'Shopping cart functionality.',
      'User authentication.',
      'Google Sign-In integration.',
      'Responsive user interface.',
      'Modern shopping experience.',
      'Product management and backend integration.',
    ],
    image: '/image/stylehub-ecommerce.jpg',
    img: '/image/stylehub-ecommerce.jpg',
    github: 'https://github.com/sundarasamy2005-bit/E_Commerce',
    liveDemo: 'https://e-commerce-xz0e.onrender.com',
    technologies: ['React', 'JavaScript', 'CSS', 'Firebase Authentication', 'Firebase', 'Node.js', 'Express.js'],
    languages: 'React, JavaScript, CSS, Firebase Authentication, Firebase, Node.js, Express.js',
    featured: true,
    status: 'Completed',
    year: '2026',
  },
  {
    id: 'mini_social_media',
    title: 'ConnectHub – Mini Social Media Platform',
    name: 'ConnectHub',
    category: 'Full Stack / Social Media',
    tagline: 'Connect, Share, and Engage with Your Community',
    description:
      'ConnectHub is a mini social media web application designed to create an interactive digital community. It provides users with a platform to share content, explore posts, and engage with a social interface built around connectivity and user interaction.',
    details: [
      'Social media user interface.',
      'Post creation and sharing.',
      'Interactive social feed.',
      'User-focused responsive design.',
      'Community interaction features.',
      'Full-stack application architecture.',
    ],
    image: '/image/connecthub-social.jpg',
    img: '/image/connecthub-social.jpg',
    github: 'https://github.com/sundarasamy2005-bit/mini_social_media',
    liveDemo: '#',
    technologies: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'CSS'],
    languages: 'React, JavaScript, Node.js, Express.js, MongoDB, CSS',
    featured: true,
    status: 'Completed',
    year: '2026',
  },
  {
    id: 'ai_voiceassistant',
    title: 'AI Voice Assistant – Intelligent Desktop Assistant',
    name: 'VoiceAssistant',
    category: 'AI / Machine Learning',
    tagline: 'Voice-Powered Intelligence for Smarter Desktop Interaction',
    description:
      'AI Voice Assistant is a Python-based intelligent desktop assistant that processes voice commands and performs useful tasks through speech recognition, machine learning-based intent classification, and AI-powered conversational capabilities. It enables voice-driven interactions, task automation, and smart command processing.',
    details: [
      'Voice command recognition.',
      'Machine learning-based intent classification.',
      'Speech-to-text processing.',
      'Text-to-speech responses.',
      'Desktop application launching.',
      'Web search and browser automation.',
      'AI conversational integration.',
      'English and Tamil voice interaction support.',
    ],
    image: '/image/ai-voice-assistant.jpg',
    img: '/image/ai-voice-assistant.jpg',
    github: 'https://github.com/sundarasamy2005-bit/AI_Voice_Assistant',
    liveDemo: '#',
    technologies: ['Python', 'Machine Learning', 'TF-IDF', 'LinearSVC', 'SpeechRecognition', 'pyttsx3', 'Gemini API'],
    languages: 'Python, Machine Learning, TF-IDF, LinearSVC, SpeechRecognition, pyttsx3, Gemini API',
    featured: true,
    status: 'Completed',
    year: '2026',
  },
  {
    id: 'show-all-collection',
    title: 'SHOW ALL COLLECTION',
    name: 'SHOW ALL COLLECTION',
    category: 'Showcase',
    tagline: 'Browse the complete numbered catalog of applications, AI platforms, and full-stack systems.',
    description: 'Browse the complete catalogue of full-stack web applications, AI models, e-commerce stores, and interactive tools with numbered index.',
    details: [
      'Full-stack web applications & dashboards.',
      'AI & machine learning platforms.',
      'Modern responsive UI/UX systems.',
    ],
    image: '/image/all-projects-robot.png',
    img: '/image/all-projects-robot.png',
    github: '#',
    liveDemo: '#',
    technologies: ['React', 'Node.js', 'Python', 'MongoDB'],
    languages: 'Full Stack, AI, Web',
    featured: true,
    status: 'Collection',
    year: '2026',
    isShowAllCard: true,
  },
];

export const ALL_PROJECTS_CATALOG = [
  ...DEFAULT_PROJECTS.filter((p) => !p.isShowAllCard),
  {
    id: 'qr_glowforge',
    title: 'QR GlowForge – Smart QR Code Generator',
    name: 'QR GlowForge',
    category: 'Web Development / Utility Tool',
    tagline: 'Transform Your Links and Text into Smart QR Codes',
    description:
      'QR GlowForge is a modern QR code generation web application designed to transform URLs, text, and other supported content into scannable QR codes. It features a user-friendly interface, real-time QR generation, and convenient QR code downloading, making it easy to create and share digital information.',
    details: [
      'Instant QR code generation.',
      'Generate QR codes from URLs and text.',
      'Real-time QR code preview.',
      'QR code image downloading.',
      'Responsive user interface.',
      'Modern glassmorphism-inspired design.',
      'Simple and interactive user experience.',
    ],
    image: '/image/qr-glowforge.png',
    img: '/image/qr-glowforge.png',
    github: 'https://github.com/sundarasamy2005-bit/QR-code-generator',
    liveDemo: 'https://qr-code-generator-qg73.onrender.com',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'QRCode.js', 'Vite'],
    languages: 'React, JavaScript, HTML5, CSS3, QRCode.js, Vite',
    featured: false,
    status: 'Completed',
    year: '2026',
  },
  {
    id: 'pro_calculator',
    title: 'Pro-Calculator – Advanced Scientific Calculator',
    name: 'Pro-Calculator',
    category: 'Web Development / Utility Tool',
    tagline: 'Precision Calculations with an Intelligent, Modern Interface',
    description:
      'Pro-Calculator is a modern scientific calculator web application designed to perform basic arithmetic and advanced mathematical calculations through an interactive interface. It combines essential mathematical operations with scientific functionality, delivering an accessible and responsive calculation experience.',
    details: [
      'Basic arithmetic operations.',
      'Scientific mathematical functions.',
      'Trigonometric calculations.',
      'Logarithmic and exponential functions.',
      'Percentage calculations.',
      'Parentheses and expression handling.',
      'Interactive calculator interface.',
      'Responsive design for desktop and mobile devices.',
      'User-friendly and modern UI.',
    ],
    image: '/image/pro-calculator.png',
    img: '/image/pro-calculator.png',
    github: 'https://github.com/sundarasamy2005-bit/Pro-Calculator',
    liveDemo: 'https://pro-calculator.onrender.com',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
    languages: 'HTML5, CSS3, JavaScript, Vite',
    featured: false,
    status: 'Completed',
    year: '2026',
  },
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
          if (data && data.length > 0 && data.some((p) => p.id === 'meditrakic_ai')) {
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
