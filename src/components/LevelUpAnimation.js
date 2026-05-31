// src/components/LevelUpAnimation.js
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withDelay,
  withSpring,
  Easing 
} from 'react-native-reanimated';
import { Crown } from 'lucide-react-native';

export default function LevelUpAnimation({ level, visible, onComplete }) {
  const overlayOpacity = useSharedValue(0);
  const textScale = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      overlayOpacity.value = withTiming(1, { duration: 400 });
      textScale.value = withSpring(1, { damping: 11, stiffness: 90 });

      // Run visual experience for 3 seconds, then slide away cleanly
      const timeout = setTimeout(() => {
        overlayOpacity.value = withTiming(0, { duration: 400 }, () => {
          if (onComplete) onComplete();
        });
        textScale.value = withTiming(0, { duration: 300 });
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [visible]);

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    transform: [{ scale: textScale.value }],
  }));

  if (!visible && overlayOpacity.value === 0) return null;

  return (
    <Animated.View style={[styles.overlay, animatedOverlayStyle]}>
      <Animated.View style={[animatedTextStyle]} className="items-center px-6">
        <View className="bg-primary/20 p-4 rounded-full mb-4 border border-primary/40">
          <Crown color="#fbbf24" size={44} fill="#fbbf24" />
        </View>
        <Text className="text-zinc-500 text-xs uppercase tracking-widest font-semibold">System Alert</Text>
        <Text className="text-white text-4xl font-black mt-1 mb-2 tracking-tight">RANK ASCENSION</Text>
        <View className="bg-zinc-900 border border-zinc-800 px-6 py-2 rounded-full">
          <Text className="text-primary font-bold text-xl">Level {level}</Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9, 9, 11, 0.96)',
    zIndex: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
});