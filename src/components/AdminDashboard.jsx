import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import "./AdminDashboard.scss";

export default function AdminDashboard() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "teams"), (snapshot) => {
      const teamList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTeams(teamList);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="header">
      <h1>Admin Dashboard</h1>
      </div>
      {teams.length === 0 ? (
        <p>Aucune équipe pour le moment.</p>
      ) : (
        <div className="team-cards">
          {teams.map(team => (
            <div className="team-card" key={team.id}>
              <h2>{team.name}</h2>
              <p><strong>Points :</strong> {team.points}</p>
              <p><strong>QR codes scannés :</strong> {team.qrcodesScanned}</p>
              <p>
                <strong>Membres :</strong>{" "}
                {team.members && team.members.length > 0
                  ? team.members.join(", ")
                  : "Aucun membre"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}