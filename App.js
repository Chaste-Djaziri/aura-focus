// App.js
import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

// Import Navigation, Custom Components, and Context
import TabNavigator from './src/navigation/TabNavigator';
import LevelUpAnimation from './src/components/LevelUpAnimation';
import { AuraProvider, useAura } from './src/store/AuraContext';

function MainApp() {
  const { currentLevel, isLevelingUp, setIsLevelingUp } = useAura();

  return (
    <View style={{ flex: 1, backgroundColor: '#09090b' }}>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>

      {/* Global Cinematic Awakening Animation Overlay */}
      <LevelUpAnimation 
        level={currentLevel} 
        visible={isLevelingUp} 
        onComplete={() => setIsLevelingUp(false)} 
      />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuraProvider>
        <MainApp />
      </AuraProvider>
    </SafeAreaProvider>
  );
}