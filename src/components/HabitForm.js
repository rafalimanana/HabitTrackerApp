import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function HabitForm({ onSubmit, initialValue = '', initialFrequency = 'daily' }) {
  const [title, setTitle] = useState(initialValue);
  const [frequency, setFrequency] = useState(initialFrequency);
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialValue);
    setFrequency(initialFrequency);
  }, [initialValue, initialFrequency]);

  const handleSubmit = () => {
    if (!title.trim()) {
      setError('Le titre est obligatoire');
      return;
    }
    setError('');
    onSubmit({ title: title.trim(), frequency });
  };

  const isFormValid = title.trim().length > 0;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nom de l'habitude"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (text.trim()) setError('');
        }}
      />
      {error ? (
        <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>
      ) : null}
      <Text style={styles.label}>Fréquence :</Text>

      <View>
        <Picker
          selectedValue={frequency}
          onValueChange={(itemValue) => setFrequency(itemValue)}
          style={styles.picker}
          mode="dropdown"
          dropdownIconColor="#333"
        >
          <Picker.Item label="Quotidienne" value="daily" />
          <Picker.Item label="Hebdomadaire" value="weekly" />
          <Picker.Item label="Mensuelle" value="monthly" />
          <Picker.Item label="Annuelle" value="yearly" />
        </Picker>
      </View>
      <TouchableOpacity
        disabled={!isFormValid}
        onPress={handleSubmit}
        style={{
          backgroundColor: isFormValid ? '#2980b9' : '#999',
          padding: 15,
          borderRadius: 10,
          alignItems: 'center',
          opacity: isFormValid ? 1 : 0.6,
        }}
      >
        <Text style={styles.buttonText}>
          Enregistrer
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 16,
  },
  label: { marginBottom: 5 },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
    overflow: 'hidden',
    height: Platform.OS === 'android' ? 50 : undefined,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  picker: { 
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10, 
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
