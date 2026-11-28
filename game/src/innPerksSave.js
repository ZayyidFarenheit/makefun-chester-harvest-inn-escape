// 6 unlockable inn perks + best score, in localStorage.
import { PERKS_KEY, BEST_KEY } from './config.js';
export function loadPerks() { try { return JSON.parse(localStorage.getItem(PERKS_KEY) || '[]'); } catch { return []; } }
export function savePerks(list) { try { localStorage.setItem(PERKS_KEY, JSON.stringify(list)); } catch {} }
export function unlockPerk(id) { const p = loadPerks(); if (!p.includes(id)) { p.push(id); savePerks(p); return true; } return false; }
export function loadBest() { try { return parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0; } catch { return 0; } }
export function saveBest(v) { try { localStorage.setItem(BEST_KEY, String(v)); } catch {} }
