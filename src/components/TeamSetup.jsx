import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase"; 
import BackgroundSVG from './BackgroundSVG';

import './TeamSetup.scss';
import CustomInput from './CustomInput';

function TeamSetup() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [teamName, setTeamName] = useState('');
  const [fadeIn, setFadeIn] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem(`team_${teamId}_name`);
    if (savedName) setTeamName(savedName);
  }, [teamId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeIn(true);
    }, 50); // petit délai (50ms suffit)
    return () => clearTimeout(timer);
  }, []);

  const createTeamInFirestore = async (teamName) => {
    try {
      const docRef = await addDoc(collection(db, "teams"), {
        name: teamName,
        points: 0,
        QrcodesScanned: 0,
        teamMembers: [],
        createdAt: new Date()
      });
      localStorage.setItem(`team_${teamId}_firestoreId`, docRef.id);
    } catch (error) {
      console.error("Erreur lors de la création de l'équipe :", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (teamName.trim() === '') return;
    localStorage.setItem(`team_${teamId}_name`, teamName);
    await createTeamInFirestore(teamName);

    setIsExiting(true);

    setTimeout(() => {
      navigate(`/team/${teamId}/players`);
    }, 600); // même durée que la transition CSS
  };


  return (
    <div className= "team-setup">
      <BackgroundSVG />
      <div className='team-setup-container'>
        <div className={`team-setup-content ${fadeIn ? "show" : ""} ${isExiting ? "exit" : ""}`}>
            <p>Nom de l'équipe</p>
            <form onSubmit={handleSubmit}>
              <CustomInput
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Nom de l'équipe"
              />
              <div className='team-setup-actions'>
                <button type="submit">Continuer</button>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
}

export default TeamSetup;