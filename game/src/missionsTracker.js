// 4-mission live checklist + Escape Plan progress per level.
export function newMissions(level) { return level.missions.map(m => ({ text: m, done: false })); }
export function checkMission(missions, i) { if (missions[i] && !missions[i].done) { missions[i].done = true; return true; } return false; }
export function missionsDone(missions) { return missions.filter(m => m.done).length; }
