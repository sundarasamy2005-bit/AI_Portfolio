import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../../hooks/useProjects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import Loader from '../common/Loader';
import SectionTitle from '../common/SectionTitle';
import './Projects.css';

const Projects = () => {
  const navigate = useNavigate();
  const { projects: fetchedProjects, loading } = useProjects();
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);

  // Guarantee that the displayed deck has the 5 featured projects + the 6th card as SHOW ALL COLLECTION (Picture 1)
  const displayProjects = useMemo(() => {
    const list = (fetchedProjects && fetchedProjects.length > 0) ? [...fetchedProjects] : [];
    const nonShowAll = list.filter(p => !p.isShowAllCard && (p.title || p.name || '').toUpperCase() !== 'SHOW ALL COLLECTION');
    const first5 = nonShowAll.slice(0, 5);

    const showAllCard = {
      id: 'show-all-collection',
      title: 'SHOW ALL COLLECTION',
      name: 'SHOW ALL COLLECTION',
      category: 'Showcase',
      description: 'Browse the complete catalogue of projects with numbered index.',
      details: 'Browse the complete catalogue of projects with numbered index.',
      image: '/image/show-all-card-bg.png',
      img: '/image/show-all-card-bg.png',
      technologies: ['React', 'Node.js', 'Python', 'Three.js'],
      languages: 'Full Stack, AI, 3D Web',
      featured: true,
      isShowAllCard: true
    };

    return [...first5, showAllCard];
  }, [fetchedProjects]);

  // Mobile 3D coverflow: mark the centred card as .mobile-active
  useEffect(() => {
    const isMobile = () => window.innerWidth <= 640;
    if (!isMobile()) return;

    const container = containerRef.current;
    if (!container) return;

    const updateActive = () => {
      if (!isMobile()) return;
      const containerRect = container.getBoundingClientRect();
      const centerX = containerRect.left + containerRect.width / 2;

      const wrappers = container.querySelectorAll('.ref1-sticky-card-wrapper');
      wrappers.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenterX = rect.left + rect.width / 2;
        const dist = Math.abs(elCenterX - centerX);
        if (dist < rect.width / 2) {
          el.classList.add('mobile-active');
        } else {
          el.classList.remove('mobile-active');
        }
      });
    };

    container.addEventListener('scroll', updateActive, { passive: true });
    setTimeout(updateActive, 100);

    return () => container.removeEventListener('scroll', updateActive);
  }, [displayProjects]);

  const handleOpenAllCollection = () => {
    navigate('/projects');
  };

  return (
    <section id="projects" className="folio-projects-section" aria-labelledby="projects-heading">
      <SectionTitle
        id="projects-heading"
        title="Featured Projects"
        subtitle="Explore interactive full-stack web applications, 3D graphics scenes, and AI software. Click any card to view architecture & live demos."
      />

      {loading && (
        <div className="projects-loader-container" aria-live="polite">
          <Loader text="Loading project portfolio..." />
        </div>
      )}

      {!loading && (
        <div className="projects-stacked-container" ref={containerRef}>
          {displayProjects.length > 0 ? (
            displayProjects.map((project, index) => (
              <ProjectCard
                key={project.id || project.title || index}
                project={project}
                index={index}
                onOpenModal={setSelectedProject}
                onOpenAllCollection={handleOpenAllCollection}
              />
            ))
          ) : (
            <div className="projects-empty-state">
              <p>No projects available yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default React.memo(Projects);
