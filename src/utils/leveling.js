// src/utils/leveling.js

export const RANKS = [
  { minLevel: 0, title: "Rookie" },
  { minLevel: 5, title: "Hunter" },
  { minLevel: 10, title: "Elite" },
  { minLevel: 20, title: "Shadow Monarch" },
];

export const getRank = (level) => {
  return RANKS.reduce((prev, curr) => (level >= curr.minLevel ? curr : prev)).title;
};

export const calculateLevel = (totalXp) => {
  // Level = floor(sqrt(totalXp / 50)) + 1
  return Math.floor(Math.sqrt(totalXp / 50)) + 1;
};