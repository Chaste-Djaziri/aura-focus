// src/screens/Dashboard.js
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRank } from '../utils/leveling';
import { useAura } from '../store/AuraContext';

export default function Dashboard() {
  const { currentLevel, xpProgress } = useAura();
  const currentRank = getRank(currentLevel);

  return (
    <SafeAreaView className="flex-1 bg-background p-6">
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header Section */}
        <View className="mb-8">
          <Text className="text-zinc-500 text-sm font-medium uppercase tracking-widest">System Sync Active</Text>
          <Text className="text-white text-3xl font-bold">Shadow Monarch</Text>
        </View>

        {/* Level Card */}
        <View className="bg-card border border-primary/20 rounded-3xl p-6 mb-6 shadow-lg shadow-primary/10">
          <View className="flex-row justify-between items-end mb-4">
            <View>
              <Text className="text-primary font-bold text-lg">Level {currentLevel}</Text>
              <Text className="text-zinc-400 text-xs">Progress to next level</Text>
            </View>
            <Text className="text-accent text-xs font-semibold uppercase tracking-wider">Rank: {currentRank}</Text>
          </View>
          
          {/* Live XP Progress Bar */}
          <View className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
            <View 
              className="h-full bg-primary" 
              style={{ width: `${Math.max(3, xpProgress)}%` }} 
            />
          </View>
        </View>

        {/* Daily Quote Section */}
        <View className="bg-zinc-900/50 border-l-4 border-primary p-4 rounded-r-xl">
          <Text className="text-zinc-300 italic text-sm">
            "Arise. Today's training determines tomorrow's dominance."
          </Text>
          <Text className="text-primary text-xs mt-2 font-bold">— System Directive</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}