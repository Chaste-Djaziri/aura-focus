import React from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAura } from '../store/AuraContext';

export default function Stats() {
  const { sessions, totalXp, currentLevel } = useAura();

  const totalFocusTime = sessions.reduce((sum, session) => sum + session.duration, 0);
  const totalSessions = sessions.length;

  const renderSession = ({ item }) => {
    const date = new Date(item.timestamp).toLocaleDateString();
    const time = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
      <View className="bg-card border border-zinc-800 rounded-xl p-4 mb-2 flex-row justify-between items-center">
        <View>
          <Text className="text-white font-semibold">{item.duration} min focus</Text>
          <Text className="text-zinc-400 text-xs">{date} at {time}</Text>
        </View>
        <View className="bg-primary/20 border border-primary px-3 py-1 rounded-full">
          <Text className="text-primary font-bold text-sm">+{item.xpEarned} XP</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} className="p-6">
        
        {/* Header */}
        <View className="mb-8">
          <Text className="text-zinc-500 text-xs uppercase tracking-widest font-medium mb-1">Performance Metrics</Text>
          <Text className="text-white text-3xl font-bold">Your Stats</Text>
        </View>

        {/* Stats Grid */}
        <View className="flex-row gap-3 mb-8">
          {/* Total XP Card */}
          <View className="flex-1 bg-card border border-primary/20 rounded-2xl p-4">
            <Text className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Total XP</Text>
            <Text className="text-primary text-2xl font-bold">{totalXp}</Text>
            <Text className="text-zinc-400 text-xs mt-1">Level {currentLevel}</Text>
          </View>

          {/* Total Sessions Card */}
          <View className="flex-1 bg-card border border-zinc-800 rounded-2xl p-4">
            <Text className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Sessions</Text>
            <Text className="text-white text-2xl font-bold">{totalSessions}</Text>
            <Text className="text-zinc-400 text-xs mt-1">completed</Text>
          </View>
        </View>

        {/* Total Focus Time Card */}
        <View className="bg-card border border-accent/20 rounded-2xl p-4 mb-8">
          <Text className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Total Focus Time</Text>
          <Text className="text-accent text-3xl font-bold">{totalFocusTime}</Text>
          <Text className="text-zinc-400 text-xs mt-1">minutes of deep work</Text>
        </View>

        {/* Session History Header */}
        <Text className="text-white text-lg font-bold mb-3">Session History</Text>

        {/* Session List */}
        {sessions.length > 0 ? (
          <FlatList
            data={[...sessions].reverse()}
            keyExtractor={(item) => item.id}
            renderItem={renderSession}
            scrollEnabled={false}
          />
        ) : (
          <View className="bg-card/50 border border-dashed border-zinc-700 rounded-xl p-6 items-center">
            <Text className="text-zinc-500 text-center">No focus sessions yet.</Text>
            <Text className="text-zinc-600 text-xs mt-2">Complete a session to start tracking.</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}
