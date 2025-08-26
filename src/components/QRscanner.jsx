import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';
import { db } from "../firebase";
import { doc, updateDoc, increment, arrayUnion, getDoc,} from "firebase/firestore";
import './QRScanner.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import BackgroundSVG from './BackgroundSVG';

function QRScannerPage() {
  const { teamId } = useParams();
  const navigate = useNavigate();

  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);

  const scannedQRs = JSON.parse(localStorage.getItem(`team_${teamId}_scannedQRs`)) || [];
  const [scannedCount, setScannedCount] = useState(scannedQRs.length);
  const [score, setScore] = useState(parseInt(localStorage.getItem(`team_${teamId}_score`)) || 0);

  const handleScan = async (qrCodeValue) => {
  if (scannedQRs.includes(qrCodeValue)) {
    alert('Ce QR code a déjà été scanné !');
    navigate(`/team/${teamId}/landing`);
    return;
  }

  // 🔥 Récupérer les points depuis Firestore
  const qrDocRef = doc(db, "qrcodes", qrCodeValue);
  const qrDocSnap = await getDoc(qrDocRef);

  if (!qrDocSnap.exists()) {
    alert("Ce QR code n'est pas valide !");
    return;
  }

  const points = qrDocSnap.data().Points || 0;

  const newScannedQRs = [...scannedQRs, qrCodeValue];

  // LocalStorage
  localStorage.setItem(`team_${teamId}_scannedQRs`, JSON.stringify(newScannedQRs));
  setScannedCount(scannedCount + 1);

  const newScore = score + points;
  setScore(newScore);
  localStorage.setItem(`team_${teamId}_score`, newScore);

  // Firebase (update de l'équipe)
  const firestoreId = localStorage.getItem(`team_${teamId}_firestoreId`);
  if (firestoreId) {
    const teamRef = doc(db, "teams", firestoreId);
    await updateDoc(teamRef, {
      Points: increment(points),
      qrcodesScanned: increment(1),
      scannedCodes: arrayUnion(qrCodeValue)
    });
  }

  alert(`QR Code scanné ! +${points} points`);
  navigate(`/team/${teamId}/landing`);
};

const handleError = (err) => {

};

useEffect(() => {
  const scannerId = "qr-scanner";
  const html5QrCode = new Html5Qrcode(scannerId);
  html5QrCodeRef.current = html5QrCode;

  const config = { fps: 10, qrbox: 250 };
  let isScannerRunning = false;

  const timeoutId = setTimeout(() => {
    html5QrCode.start(
      { facingMode: "environment" },
      config,
      async (decodedText) => {
        if (isScannerRunning) {
          isScannerRunning = false;
          try {
            await html5QrCode.stop();
            await html5QrCode.clear();
          } catch (err) {
            console.error("Erreur lors de l'arrêt du scanner :", err);
          }
          handleScan(decodedText);
        }
      },
      handleError
    ).then(() => {
      isScannerRunning = true;
    }).catch((err) => {
      console.error("Impossible de démarrer le scanner :", err);
    });
  }, 500);

  return () => {
    clearTimeout(timeoutId);

    if (isScannerRunning) {
      html5QrCode.stop()
        .then(() => html5QrCode.clear())
        .catch((err) => console.error("Erreur lors de l'arrêt du scanner :", err));
    } else {
      try {
        html5QrCode.clear();
      } catch (err) {
        console.error("Erreur lors du clear() sans stop :", err);
      }
    }
  };
}, []);

  const teamName = localStorage.getItem(`team_${teamId}_name`) || 'Équipe inconnue';

  return (
    <div className='QRScannerPage'>
      <BackgroundSVG />
      <div className='QRScannerContent'>
        <div className='QRScannerHeader'>
          <p>Scan le QR Code</p>
        </div>
        <div className='QRScannerContainer'>
        <div id="qr-scanner" ref={scannerRef} />
        </div>
        
        <div className='QRScannerInfo'>
          <p>Score total : {score}</p>
          <p>QR codes scannés : {scannedCount}</p>
          <p>Équipe {teamName}</p>
        </div>

        <button onClick={() => navigate(`/team/${teamId}/landing`)}>
          <FontAwesomeIcon icon={faArrowLeft} className='Arrow' />
        </button>
      </div>
    </div>
  );
}

export default QRScannerPage;
