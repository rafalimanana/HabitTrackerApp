import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

function getFrequencyLabel(freq) {
  switch (freq) {
    case 'daily':
      return 'Quotidienne';
    case 'weekly':
      return 'Hebdomadaire';
    case 'monthly':
      return 'Mensuelle';
    case 'yearly':
      return 'Annuelle';
    default:
      return freq;
  }
}

export default function HabitItem({ habit, markDone, removeHabit, navigation, habits, setHabits }) {
  return (
    <View style={[styles.item, habit.completed && styles.itemCompleted]}>
      <TouchableOpacity
        style={{ flex: 1 }}
        activeOpacity={0.7}
        onPress={() => navigation.navigate('EditHabit', { habit, habits, setHabits })}
      >
        <Text style={[styles.text, habit.completed && styles.completed]}>
          {habit.title} ({getFrequencyLabel(habit.frequency)})
        </Text>
        <Text style={styles.streak}>Jours consécutifs : {habit.streak || 0}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, habit.completed ? styles.cancelButton : styles.completeButton]}
        onPress={() => markDone(habit.id)}
      >
        <Text style={styles.buttonText}>{habit.completed ? 'Annuler' : 'Fait'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={() => removeHabit(habit.id)}>
        <Text style={styles.buttonText}>Supprimer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  itemCompleted: { backgroundColor: '#e0f7fa' },
  text: { fontSize: 16, color: '#333' },
  completed: { textDecorationLine: 'line-through', color: '#999' },
  streak: { fontSize: 12, color: '#555' },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginLeft: 5,
  },
  completeButton: { backgroundColor: '#27ae60' },
  cancelButton: { backgroundColor: '#f39c12' },
  deleteButton: { backgroundColor: '#e74c3c' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
