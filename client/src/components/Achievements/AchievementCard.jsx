import React from 'react';
import GlowCard from '../ui/spotlight-card';

const AchievementCard = ({ achievement, onOpenModal }) => {
  if (achievement.type === 'action-card') {
    return (
      <GlowCard glowColor="#f59e0b">
        <div className="achievement-card action-card-container" style={{ 
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }}>
          {/* Mac OS Window Header */}
          <div className="mac-window-header">
            <div className="mac-window-dots">
              <span className="mac-dot mac-red"></span>
              <span className="mac-dot mac-yellow"></span>
              <span className="mac-dot mac-green"></span>
            </div>
            <div className="mac-window-url-bar">
              <i className="fas fa-lock" style={{ fontSize: '10px', marginRight: '6px' }}></i>
              <span>Collection</span>
            </div>
            <div className="mac-window-icons">
               <i className="fas fa-bars"></i>
            </div>
          </div>
          
          {/* Action Card Content */}
          <div className="action-card-content-area" style={{
            background: `url('https://cdn.discordapp.com/attachments/1068864708708171786/1143899736500125717/coder_boy.jpg') center/cover no-repeat`,
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div className="action-card-overlay" style={{
              position: 'absolute', inset: 0, background: 'rgba(5, 10, 25, 0.6)'
            }}></div>
            <button className="show-all-btn" style={{
              position: 'relative',
              zIndex: 10,
              background: '#111',
              border: '1px solid #f59e0b',
              color: '#f59e0b',
              padding: '12px 30px',
              borderRadius: '30px',
              fontWeight: 'bold',
              fontSize: '1.2rem',
              letterSpacing: '1px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              {achievement.actionText}
            </button>
          </div>
        </div>
      </GlowCard>
    );
  }

  return (
    <GlowCard glowColor="gold">
      <div className="achievement-card">
        {/* Mac OS Window Header */}
        <div className="mac-window-header">
          <div className="mac-window-dots">
            <span className="mac-dot mac-red"></span>
            <span className="mac-dot mac-yellow"></span>
            <span className="mac-dot mac-green"></span>
          </div>
          <div className="mac-window-url-bar">
            <i className="fas fa-lock" style={{ fontSize: '10px', marginRight: '6px' }}></i>
            <span>Profile <i className="fas fa-chevron-down" style={{ fontSize: '10px', marginLeft: '4px' }}></i></span>
          </div>
          <div className="mac-window-icons">
             <i className="fas fa-bars"></i>
          </div>
        </div>

        <img className="card-media" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }} src={achievement.certImg || achievement.image} alt={achievement.name || achievement.title} />
        <div className="card-content">
          <div className="card-header">
            <h3 style={{ color: '#38BDF8' }}>{achievement.name || achievement.title}</h3>
          </div>
          <p>{achievement.desc || achievement.description}</p>
          <div className="action-buttons">
            <i className="fas fa-external-link-alt icon-action open-icon-card" onClick={(e) => { e.stopPropagation(); if (onOpenModal) onOpenModal(achievement); }}></i>
            {achievement.linkedinPost && (
              <i className="fab fa-linkedin linkedin-icon" style={{ color: '#0a66c2', fontSize: '1.3rem' }} onClick={(e) => { e.stopPropagation(); window.open(achievement.linkedinPost, '_blank'); }}></i>
            )}
          </div>
        </div>
      </div>
    </GlowCard>
  );
};

export default React.memo(AchievementCard);
