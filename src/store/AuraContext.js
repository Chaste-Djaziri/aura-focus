import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateLevel } from '../utils/leveling';

const AuraContext = createContext();

export const AuraProvider = ({ children }) => {
  const [totalXp, setTotalXp] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isLevelingUp, setIsLevelingUp] = useState(false);
  const [sessions, setSessions] = useState([]); // Track focus sessions

  useEffect(() => {
    loadProgression();
  }, []);

  const loadProgression = async () => {
    try {
      const savedXp = await AsyncStorage.getItem('@total_xp');
      const savedSessions = await AsyncStorage.getItem('@focus_sessions');
      
      if (savedXp) {
        const xpInt = parseInt(savedXp, 10);
        setTotalXp(xpInt);
        setCurrentLevel(calculateLevel(xpInt));
      }
      
      if (savedSessions) {
        setSessions(JSON.parse(savedSessions));
      }
    } catch (error) {
      console.error("Failed to load progression.", error);
    }
  };

  const awardXp = async (amount) => {
    try {
      const newXp = totalXp + amount;
      setTotalXp(newXp);
      await AsyncStorage.setItem('@total_xp', newXp.toString());

      const targetLevel = calculateLevel(newXp);
      if (targetLevel > currentLevel) {
        setCurrentLevel(targetLevel);
        setIsLevelingUp(true);
      }
    } catch (error) {
      console.error("Failed to sync XP.", error);
    }
  };

  const addFocusSession = async (durationMinutes) => {
    try {
      const newSession = {
        id: Date.now().toString(),
        duration: durationMinutes,
        timestamp: new Date().toISOString(),
        xpEarned: 50,
      };
      
      const updatedSessions = [...sessions, newSession];
      setSessions(updatedSessions);
      await AsyncStorage.setItem('@focus_sessions', JSON.stringify(updatedSessions));
      
      // Award XP
      awardXp(50);
    } catch (error) {
      console.error("Failed to save focus session.", error);
    }
  };

  // Calculate progress using the correct sqrt formula
  const xpForCurrentLevel = (currentLevel - 1) ** 2 * 50;
  const xpForNextLevel = currentLevel ** 2 * 50;
  const xpProgress = ((totalXp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;

  const value = {
    totalXp,
    currentLevel,
    isLevelingUp,
    setIsLevelingUp,
    awardXp,
    addFocusSession,
    sessions,
    xpProgress: Math.max(0, Math.min(xpProgress, 100))
  };

  return <AuraContext.Provider value={value}>{children}</AuraContext.Provider>;
};

export const useAura = () => {
  const context = useContext(AuraContext);
  if (!context) {
    throw new Error('useAura must be used within an AuraProvider');
  }
  return context;
};
