import React from 'react';
import { View, StyleSheet } from 'react-native';
import HabitForm from '../components/HabitForm';

export default function AddHabitScreen({ route, navigation }) {
  const { habits, setHabits } = route.params;

  const addHabit = ({ title, frequency }) => {
    const newHabit = {
      id: Date.now(),
      title,
      frequency,
      completed: false,
      streak: 0,
      lastDone: null,
      lastDoneDate: null
    };
    setHabits([...habits, newHabit]);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <HabitForm onSubmit={addHabit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
});
