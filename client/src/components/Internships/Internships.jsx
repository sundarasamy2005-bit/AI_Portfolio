import React, { useEffect, useState } from 'react';
import { getInternships } from '../../services/internshipService';
import { internships as staticInternships } from '../../data/internships';
import InternshipCard from './InternshipCard';
import InternshipModal from './InternshipModal';
import SectionTitle from '../common/SectionTitle';
import './Internships.css';

const Internships = () => {
  const [internshipsList, setInternshipsList] = useState(staticInternships);
  const [selectedInternship, setSelectedInternship] = useState(null);

  useEffect(() => {
    getInternships()
      .then((data) => {
        if (data && data.length > 0) setInternshipsList(data);
      })
      .catch(() => setInternshipsList(staticInternships));
  }, []);

  if (!internshipsList || internshipsList.length === 0) return null;

  return (
    <section id="internships" className="internships-section" aria-labelledby="internships-heading">
      <SectionTitle
        id="internships-heading"
        title="Internship Experience"
        subtitle="Practical development experience building web applications and collaborating on technical projects."
      />

      {/* ── User Horizontal Scroll & Moving Points Tracker ── */}
      <div className="internships-scroll-container">
        <div className="internships-cards-track">
          {internshipsList.map((item, idx) => (
            <InternshipCard
              key={item.id || idx}
              item={item}
              index={idx}
              onSelect={setSelectedInternship}
            />
          ))}
        </div>
      </div>

      {/* ── Certificate Preview Modal (Reference Image 2) ── */}
      <InternshipModal
        item={selectedInternship}
        onClose={() => setSelectedInternship(null)}
      />
    </section>
  );
};

export default React.memo(Internships);
