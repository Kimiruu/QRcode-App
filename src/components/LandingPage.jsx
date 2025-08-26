import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import "./LandingPage.scss";
import BackgroundSVG from './BackgroundSVG';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

  function LandingPage() {
    const navigate = useNavigate();
    const [isExiting, setIsExiting] = useState(false);

    const handleStart = () => {
      let teamId = localStorage.getItem("teamId");

      if (!teamId) {
        teamId = Date.now().toString();
        localStorage.setItem("teamId", teamId);
      }
    
      const teamName = localStorage.getItem(`team_${teamId}_name`);
    
      // Lance l'animation de sortie
      setIsExiting(true);
    
      // Attend la fin de l'animation avant de naviguer
      setTimeout(() => {
        if (teamName) {
          navigate(`/team/${teamId}/landing`);
        } else {
          navigate(`/team/${teamId}`);
        }
      }, 1000); // durée de ton animation (ms)
    };

  return (
    <div className={`landing-page ${isExiting ? "exit" : ""}`}>
        <BackgroundSVG />
      <div className='landing-content'>
      <p>Enregistrer son équipe</p>
      <button onClick={handleStart}>
        <FontAwesomeIcon icon={faArrowRight} className='Arrow' />
      </button>
      </div>
    </div>
  );
}

export default LandingPage;
