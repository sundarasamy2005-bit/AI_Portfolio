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
      { name: 'JavaScript', icon: 'javascript', level: 88, color: '#F7DF1E' },
      { name: 'React', icon: 'react', level: 85, color: '#61DAFB' }
    ]
  },
  {
    id: 'backend-db',
    title: 'Backend & Database',
    iconKey: 'backend',
    skills: [
      { name: 'Node.js', icon: 'nodejs', level: 82, color: '#339933' },
      { name: 'Express.js', icon: 'expressjs', level: 80, color: '#38BDF8' },
      { name: 'Python', icon: 'python', level: 82, color: '#3776AB' },
      { name: 'MongoDB', icon: 'mongodb', level: 80, color: '#47A248' },
      { name: 'Firebase', icon: 'firebase', level: 78, color: '#FFCA28' }
    ]
  },
  {
    id: 'tools-devops',
    title: 'Tools & DevOps',
    iconKey: 'design',
    skills: [
      { name: 'Git', icon: 'git', level: 85, color: '#F05032' },
      { name: 'GitHub', icon: 'github', level: 85, color: '#c9d1d9' },
      { name: 'Figma', icon: 'figma', level: 85, color: '#F24E1E' },
      { name: 'VS Code', icon: 'vscode', level: 92, color: '#007ACC' },
      { name: 'Docker', icon: 'docker', level: 75, color: '#2496ED' }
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
