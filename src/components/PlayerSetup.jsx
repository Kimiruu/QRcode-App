import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";
import BackgroundSVG from './BackgroundSVG';
import './PlayerSetup.scss';
import CustomInput from './CustomInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

function PlayerSetup() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [players, setPlayers] = useState(() => {
    const storedPlayers = localStorage.getItem(`team_${teamId}_players`);
    return storedPlayers ? JSON.parse(storedPlayers) : [];
  });

  const [newPlayer, setNewPlayer] = useState('');
  const [fadeIn, setFadeIn] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Ajoute un joueur 
  const addPlayer = async () => {
    if (newPlayer.trim() === '') return; // ignore si vide
    const updatedPlayers = [...players, newPlayer.trim()];
    setPlayers(updatedPlayers);

    // LocalStorage Update
    localStorage.setItem(`team_${teamId}_players`, JSON.stringify(updatedPlayers));
    setNewPlayer('');

    // Firestore update
    const firestoreId = localStorage.getItem(`team_${teamId}_firestoreId`);
    if (firestoreId) {
      const teamRef = doc(db, "teams", firestoreId);
      await updateDoc(teamRef, {
        members: updatedPlayers
      });
    }
  };

  // Supprime un joueur 
  const removePlayer = async (index) => {
    const updatedPlayers = players.filter((_, i) => i !== index);
    setPlayers(updatedPlayers);

    // LocalStorage Updates
    localStorage.setItem(`team_${teamId}_players`, JSON.stringify(updatedPlayers));

    // Firestore update
    const firestoreId = localStorage.getItem(`team_${teamId}_firestoreId`);
    if (firestoreId) {
      const teamRef = doc(db, "teams", firestoreId);
      await updateDoc(teamRef, {
        members: updatedPlayers
      });
    }
  };

  // Passe à la page TeamLanding
  const goToLanding = () => {
    
    setIsExiting(true);
    setTimeout(() => {
      navigate(`/team/${teamId}/landing`);
    }, 600); // durée de la transition CSS
  };

  // Effet pour gérer l'animation de fade-in
  useEffect(() => {
      const timer = setTimeout(() => {
        setFadeIn(true);
      }, 50); // petit délai (50ms suffit)
      return () => clearTimeout(timer);
    }, []);

  return (
    <div className='player-setup'>
      <BackgroundSVG />
      <div className='player-setup-container'>
          <div className={`player-setup-content ${fadeIn ? "show" : ""} ${isExiting ? "exit" : ""}`}>
            <div className='player-setup-header'>
            <p> Enregistrer son équipe </p>
            <div>
              <CustomInput
              placeholder="Nom du joueur"
              value={newPlayer}
              onChange={(e) => setNewPlayer(e.target.value)}
              button
              onButtonClick={addPlayer}
              maxLength={20}
              />
          </div>
        
      

      {players.length > 0 && (
        <ul className='player-list'>
          {players.map((player, index) => (
            <li key={index}>
              {player}{' '}
              <button onClick={() => removePlayer(index)} className='remove-player-button'>
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </li>
          ))}
        </ul>
      )}  
      </div>

      <button onClick={goToLanding} className='finish-button'>
        Terminer
      </button>
      </div>
      </div>
    </div>
  );
}

export default PlayerSetup;