import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from 'react-router-dom';
import './TeamSettings.scss';
import CustomInput from './CustomInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

function TeamSettings() {
  const navigate = useNavigate();
  const { teamId } = useParams();
  const [teamName, setTeamName] = useState('');
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState('');

  const [firestoreId, setFirestoreId] = useState(null);

  // Récupère firestoreId depuis localStorage
  useEffect(() => {
    if (!teamId) return navigate('/');
    const storedFirestoreId = localStorage.getItem(`team_${teamId}_firestoreId`);
    if (!storedFirestoreId) {
      console.warn("Firestore ID introuvable dans localStorage");
      return;
    }
    setFirestoreId(storedFirestoreId);
  }, [teamId, navigate]);

  // Charge les données depuis Firestore
  useEffect(() => {
    const fetchTeamData = async () => {
      if (!firestoreId) return;

      const teamRef = doc(db, 'teams', firestoreId);
      const teamSnap = await getDoc(teamRef);

      if (teamSnap.exists()) {
        const data = teamSnap.data();
        setTeamName(data.name || '');
        setMembers(data.members || []);

        // Mise à jour du localStorage
        localStorage.setItem(`team_${teamId}_name`, data.name || '');
        localStorage.setItem(`team_${teamId}_players`, JSON.stringify(data.members || []));
      } else {
        console.warn("Document Firestore non trouvé pour firestoreId :", firestoreId);
      }
    };

    fetchTeamData();
  }, [firestoreId, teamId]);

  const updateTeamName = async () => {
    if (!firestoreId) return;
    const teamRef = doc(db, 'teams', firestoreId);
    await updateDoc(teamRef, { name: teamName });

    localStorage.setItem(`team_${teamId}_name`, teamName);
    alert('Nom de l’équipe mis à jour !');
  };

  const addMember = async () => {
    if (!newMember.trim()) return;
    const updatedMembers = [...members, newMember.trim()];
    setMembers(updatedMembers);
    setNewMember('');

    if (!firestoreId) return;
    const teamRef = doc(db, 'teams', firestoreId);
    await updateDoc(teamRef, { members: updatedMembers });

    localStorage.setItem(`team_${teamId}_players`, JSON.stringify(updatedMembers));
  };

  const removeMember = async (index) => {
    const updatedMembers = members.filter((_, i) => i !== index);
    setMembers(updatedMembers);

    if (!firestoreId) return;
    const teamRef = doc(db, 'teams', firestoreId);
    await updateDoc(teamRef, { members: updatedMembers });

    localStorage.setItem(`team_${teamId}_players`, JSON.stringify(updatedMembers));
  };

  return (
    <div className='team-settings'>

      <div className='header'>
        <p>Paramètres</p>
      </div>

      <div className='settings-content'>
        <div>
          <CustomInput 
          placeholder={"Nom de l'équipe"}
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          button
          onButtonClick={updateTeamName}
          />
        </div>

        <div className='members-section'>
          <div>
            <CustomInput 
            placeholder="Nom du joueur"
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
            button
            onButtonClick={addMember}
            />
          </div>
    
          {members.length > 0 && (
            <ul className='player-list'>
              {members.map((member, index) => (
                <li key={index}>
                  {member}{' '}
                  <button onClick={() => removeMember(index)} className='remove-player-button'>
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </li>
              ))}
            </ul>
        )}
        </div>
      </div>

      <div className='footer'>
        <button
          onClick={() => navigate(`/team/${teamId}/landing`)}
        >
          Retour à l’équipe
        </button>
      </div>
    </div>
  );
}

export default TeamSettings;
