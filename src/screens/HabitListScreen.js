import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HabitItem from '../components/HabitItem';

export default function HabitListScreen({ navigation }) {
  const [habits, setHabits] = useState([]);

  // Charger les habitudes depuis AsyncStorage
  useEffect(() => {
    const loadHabits = async () => {
      const stored = await AsyncStorage.getItem('habits');
      if (stored) setHabits(JSON.parse(stored));
    };
    loadHabits();
  }, []);

  // Sauvegarder à chaque changement
  useEffect(() => {
    AsyncStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const removeHabit = (id) => setHabits(habits.filter(h => h.id !== id));

  const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = formatDate(new Date());

  const markDone = (id) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        const yesterday = formatDate(new Date(Date.now() - 86400000));

        if (habit.lastDoneDate === today) {
          return { ...habit, lastDoneDate: null, completed: false };
        } else {
          const newStreak =
            habit.lastDoneDate === yesterday
              ? (habit.streak || 0) + 1
              : 1;

          return { ...habit, lastDoneDate: today, completed: true, streak: newStreak };
        }
      }
      return habit;
    });

    setHabits(updatedHabits);
  };


  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddHabit', { habits, setHabits })}
      >
        <Text style={styles.addButtonText}>+ Ajouter une habitude</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.addButton, { backgroundColor: '#8e44ad' }]}
        onPress={() => navigation.navigate('Stats')}
      >
        <Text style={styles.addButtonText}>📊 Voir les statistiques</Text>
      </TouchableOpacity>


      {habits.length === 0 ? (
        <Text style={styles.empty}>Aucune habitude pour l'instant.</Text>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <HabitItem 
              habit={item} 
              markDone={markDone} 
              removeHabit={removeHabit} 
              navigation={navigation}
              habits={habits}
              setHabits={setHabits}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f3f5' },
  empty: { marginTop: 20, fontSize: 16, textAlign: 'center', color: '#777' },
  addButton: {
    backgroundColor: '#2980b9',
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
