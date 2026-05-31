# Aura Focus: The System

Aura Focus is a gamified productivity application designed to help you "level up" your life by completing real-world tasks and maintaining deep focus.

## ⚔️ The Leveling System

The "System" calculates your power level based on your total accumulated XP.

- **Formula:** `Level = floor(sqrt(XP / 50)) + 1`
- **XP Sources:**
  - **Quests (Tasks):** +20 XP per quest completed.
  - **Deep Focus (Timer):** +50 XP per 25-minute session.

### 🎖️ Ranks
- **Rookie:** Level 0-4
- **Hunter:** Level 5-9
- **Elite:** Level 10-19
- **Shadow Monarch:** Level 20+

## 🛠️ Architecture

- **State Management:** React Context API (`AuraContext`) for global XP and Level state.
- **Styling:** TailwindCSS via NativeWind.
- **Navigation:** React Navigation (Bottom Tabs).
- **Persistence:** AsyncStorage for local data.

## 🚀 How to Run

1. `npm install`
2. `npx expo start`
