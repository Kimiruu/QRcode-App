import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import TeamSetup from './components/TeamSetup';
import PlayerSetup from './components/PlayerSetup';
import TeamLanding from './components/TeamLanding';
import QRScanner from './components/QRScanner';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import TeamSettings from './components/TeamSettings';
import './App.css';

function App() {

  const getTeamId = () => localStorage.getItem('teamId');

  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Team setup routes */}
        <Route path="/team/:teamId" element={<TeamSetupWrapper />} />
        <Route path="/team/:teamId/players" element={<PlayerSetupWrapper />} />
        <Route path="/team/:teamId/landing" element={<TeamLandingWrapper />} />
        <Route path="/team/:teamId/scan" element={<QRScannerWrapper />} />
        <Route path="/team/:teamId/settings" element={<TeamSettingsWrapper />} />

        {/* Admin */}
        <Route path="/logadmin" element={<AdminLogin />} />
        <Route path="/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

// Wrappers pour éviter les redirections fantômes
const TeamSetupWrapper = () => {
  const teamId = localStorage.getItem('teamId');
  return teamId ? <TeamSetup /> : <Navigate to="/" replace />;
};

const PlayerSetupWrapper = () => {
  const teamId = localStorage.getItem('teamId');
  const players = JSON.parse(localStorage.getItem(`team_${teamId}_players`) || '[]');
  return teamId && players.length === 0 ? <PlayerSetup /> : <Navigate to={`/team/${teamId}/landing`} replace />;
};

const TeamLandingWrapper = () => {
  const teamId = localStorage.getItem('teamId');
  const teamName = localStorage.getItem(`team_${teamId}_name`);
  return teamId && teamName ? <TeamLanding /> : <Navigate to="/" replace />;
};

const QRScannerWrapper = () => {
  const teamId = localStorage.getItem('teamId');
  return teamId ? <QRScanner /> : <Navigate to="/" replace />;
};

const TeamSettingsWrapper = () => {
  const teamId = localStorage.getItem('teamId');
  return teamId ? <TeamSettings /> : <Navigate to="/" replace />;
};

export default App;
