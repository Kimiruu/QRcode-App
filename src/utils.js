// utils.js
export const getTeamId = () => localStorage.getItem('teamId');
export const hasTeamName = (teamId) => !!localStorage.getItem(`team_${teamId}_name`);
