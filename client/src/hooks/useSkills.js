import { useState, useEffect, useMemo } from 'react';
import { getSkills } from '../services/skillService';

export const ORDERED_SKILL_CATEGORIES = [
  {
    id: 'frontend',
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
    id: 'ui-ux-tools',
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
    id: 'backend-db',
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
    id: 'programming',
    title: 'Programming Languages',
    iconKey: 'terminal',
    skills: [
      { name: 'Python', icon: 'python', level: 80, color: '#3776AB' },
      { name: 'Java', icon: 'java', level: 75, color: '#5382A1' },
      { name: 'C++', icon: 'cplusplus', level: 70, color: '#00599C' }
    ]
  }
];

export const useSkills = () => {
  const [skills, setSkills] = useState(ORDERED_SKILL_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchSkillsData = async () => {
      try {
        setLoading(true);
        const data = await getSkills();
        if (isMounted) {
          if (data && data.length > 0) {
            setSkills(data);
          } else {
            setSkills(ORDERED_SKILL_CATEGORIES);
          }
        }
      } catch (err) {
        if (isMounted) {
          console.info('Notice: Using ordered skills layout until Firestore collection is populated.');
          setSkills(ORDERED_SKILL_CATEGORIES);
          setError(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSkillsData();

    return () => {
      isMounted = false;
    };
  }, []);

  const memoizedSkills = useMemo(() => skills, [skills]);

  return { skills: memoizedSkills, loading, error };
};
