import React from 'react';

const AboutContent = () => {
  return (
    <div className="space-y-8">
      <div className="stats shadow w-full">
        <div className="stat">
          <div className="stat-title">Étudiants</div>
          <div className="stat-value text-primary">+30 pays</div>
          <div className="stat-desc">Afrique et monde</div>
        </div>
        
        <div className="stat">
          <div className="stat-title">Formation</div>
          <div className="stat-value text-secondary">Ingénierie</div>
          <div className="stat-desc">Eau & Environnement</div>
        </div>
        
        <div className="stat">
          <div className="stat-title">Localisation</div>
          <div className="stat-value text-accent">Ouagadougou</div>
          <div className="stat-desc">Burkina Faso</div>
        </div>
      </div>

      

      

      <div className="alert shadow-lg">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-info flex-shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>Une institution de renommée internationale basée à Ouagadougou, Burkina Faso.</span>
        </div>
      </div>
    </div>
  );
};

export default AboutContent;