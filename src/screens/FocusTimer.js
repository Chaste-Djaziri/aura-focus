import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Play, Pause, RotateCcw } from 'lucide-react-native';
import { useAura } from '../store/AuraContext';

export default function FocusTimer() {
  const [seconds, setSeconds] = useState(1500); // 25 minutes default
  const [isActive, setIsActive] = useState(false);
  const { addFocusSession } = useAura();

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
      handleSessionComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const handleSessionComplete = async () => {
    const durationMinutes = 25;
    await addFocusSession(durationMinutes);

    Alert.alert(
      "Focus Complete!", 
      "Incredible dedication. +50 XP Gained. Check your quest list to stack your extra multipliers!",
      [{ text: "Arise" }]
    );
    setSeconds(1500);
  };

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View className="flex-1 bg-background items-center justify-center p-6">
      
      {/* Glow Aura Timer Dial */}
      <View className="w-72 h-72 rounded-full border-4 border-primary items-center justify-center mb-12 shadow-2xl shadow-primary/30 bg-card/40">
        <Text className="text-white text-6xl font-black tracking-tighter">
          {formatTime(seconds)}
        </Text>
        <Text className="text-primary mt-2 uppercase tracking-widest font-bold text-xs">
          {isActive ? 'Aura Channeling' : 'System Idle'}
        </Text>
      </View>

      {/* Control Mechanics */}
      <View className="flex-row items-center space-x-6">
        <TouchableOpacity 
          onPress={() => {
            setIsActive(false);
            setSeconds(1500);
          }}
          className="bg-zinc-900 border border-zinc-800 w-14 h-14 rounded-full items-center justify-center"
        >
          <RotateCcw color="#a1a1aa" size={20} />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setIsActive(!isActive)}
          className="bg-primary w-20 h-20 rounded-full items-center justify-center shadow-lg shadow-primary/40"
        >
          {isActive ? <Pause color="white" size={28} /> : <Play color="white" size={28} fill="white" />}
        </TouchableOpacity>
      </View>
    </View>
  );
}
