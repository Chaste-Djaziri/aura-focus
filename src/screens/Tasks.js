// src/screens/Tasks.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plus, Trash2, CheckCircle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAura } from '../store/AuraContext';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const { awardXp } = useAura();

  // Automatically load tasks from storage when the screen opens
  useEffect(() => {
    loadTasks();
  }, []);

  // Fetch tasks from local phone storage
  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem('@tasks');
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error("Failed to load tasks from storage", error);
    }
  };

  // Add a new task to the list and save it
  const addTask = async () => {
    if (input.trim() === '') return;

    const newTask = { 
      id: Date.now().toString(), 
      text: input, 
      completed: false 
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    setInput(''); // Clear the text input box

    try {
      await AsyncStorage.setItem('@tasks', JSON.stringify(updatedTasks));
    } catch (error) {
      console.error("Failed to save task", error);
    }
  };

  // Toggle task completion and award global XP
  const completeTask = async (id) => {
    const taskToModify = tasks.find(t => t.id === id);
    
    const updatedTasks = tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    
    setTasks(updatedTasks);

    try {
      await AsyncStorage.setItem('@tasks', JSON.stringify(updatedTasks));
      
      // If the task was just marked as completed (was false, now true)
      if (taskToModify && !taskToModify.completed) {
        
        // ⚡ Gained XP via Context
        awardXp(20);

        Alert.alert(
          "QUEST COMPLETE!", 
          "⚡ +20 XP Gained. Your power grows...",
          [{ text: "Arise" }]
        );
      }
    } catch (error) {
      console.error("Failed to update task completion", error);
    }
  };

  // Delete a task permanently
  const deleteTask = async (id) => {
    const updatedTasks = tasks.filter(t => t.id !== id);
    setTasks(updatedTasks);
    try {
      await AsyncStorage.setItem('@tasks', JSON.stringify(updatedTasks));
    } catch (error) {
      console.error("Failed to delete task", error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background p-6">
      <Text className="text-white text-2xl font-bold mb-1">Daily Quests</Text>
      <Text className="text-zinc-500 mb-6 text-xs uppercase tracking-widest">Clear them to claim your rewards</Text>
      
      {/* Input Area */}
      <View className="flex-row mb-6">
        <TextInput 
          className="flex-1 bg-card text-white p-4 rounded-l-2xl border border-zinc-800 focus:border-primary"
          placeholder="Enter a new quest..."
          placeholderTextColor="#52525b"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity 
          onPress={addTask}
          className="bg-primary p-4 rounded-r-2xl justify-center items-center"
        >
          <Plus color="white" size={24} />
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList 
        data={tasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View className="flex-row items-center bg-card p-4 rounded-2xl mb-3 border border-zinc-800 shadow-md">
            <TouchableOpacity onPress={() => completeTask(item.id)}>
              <CheckCircle 
                color={item.completed ? "#8b5cf6" : "#27272a"} 
                fill={item.completed ? "rgba(139, 92, 246, 0.2)" : "transparent"}
                size={28} 
              />
            </TouchableOpacity>
            
            <Text className={`flex-1 ml-3 text-base ${item.completed ? 'text-zinc-600 line-through' : 'text-zinc-200'}`}>
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)} className="p-1">
              <Trash2 color="#ef4444" size={20} />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}