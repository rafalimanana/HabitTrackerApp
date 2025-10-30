import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import HabitForm from '../components/HabitForm';
import { Text } from 'react-native';

export default function EditHabitScreen({ route, navigation }) {
  const { habit, habits, setHabits } = route.params;
  const [initialData, setInitialData] = useState({ title: '', frequency: 'daily' });

  useEffect(() => {
    if (habit) {
      setInitialData({ title: habit.title || '', frequency: habit.frequency || 'daily' });
    }
  }, [habit]);

  const editHabit = ({ title, frequency }) => {
    setHabits(habits.map(h => h.id === habit.id ? { ...h, title, frequency } : h));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Modifier l'habitude
      </Text>
      <HabitForm 
        onSubmit={editHabit} 
        initialValue={initialData.title}
        initialFrequency={initialData.frequency}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
});
