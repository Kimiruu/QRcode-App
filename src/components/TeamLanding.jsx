import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import "./TeamLanding.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faGear } from '@fortawesome/free-solid-svg-icons';
import BackgroundSVG from './BackgroundSVG';

function TeamLanding() {
  const navigate = useNavigate();
  const { teamId } = useParams();
  const location = useLocation(); // <- on écoute le changement de route

  const [teamName, setTeamName] = useState('');
  const [score, setScore] = useState(0);
  const [scannedCount, setScannedCount] = useState(0);

  const loadData = () => {
    const id = teamId || localStorage.getItem('teamId');

    const savedName = localStorage.getItem(`team_${id}_name`);
    if (savedName) setTeamName(savedName);

    setScore(parseInt(localStorage.getItem(`team_${id}_score`)) || 0);

    const scannedQRs = JSON.parse(localStorage.getItem(`team_${id}_scannedQRs`)) || [];
    setScannedCount(scannedQRs.length);
  };

  useEffect(() => {
    loadData();
  }, [teamId, location]); // <- se déclenche à chaque changement de route

  const goToScanner = () => {
    navigate(`/team/${teamId}/scan`);
  };

  return (
    <div className='TeamLanding'>
      <BackgroundSVG />
      <div className='TeamLandingContent'>
        <div className='TeamHeader'>
          <p>Équipe {teamName}</p>
          <button
          onClick={() => navigate(`/team/${teamId}/settings`)}
          >
            <FontAwesomeIcon icon={faGear} />
          </button>
        </div>
        <div className='TeamStats'>
          <p>{score} Points</p>
          <p>{scannedCount} QR codes scannés </p>
        </div>
        <div className='TeamAction'>
          <p>TROUVER !</p>
          <button onClick={goToScanner}>
            <FontAwesomeIcon icon={faArrowRight} className='Arrow' />
          </button>
        </div>
      </div>
      
    </div>
  );
}

export default TeamLanding;