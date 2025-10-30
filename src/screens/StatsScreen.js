import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LineChart } from 'react-native-chart-kit';

export default function StatsScreen({ route, navigation }) {
  const [habits, setHabits] = useState([]);
  const [stats, setStats] = useState({ total: 0, doneToday: 0, bestStreak: 0 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const loadStats = async () => {
      const stored = await AsyncStorage.getItem('habits');
      if (stored) {
        const parsed = JSON.parse(stored);
        setHabits(parsed);

        const today = new Date().toISOString().slice(0, 10);
        const doneToday = parsed.filter(h => h.lastDoneDate === today).length;
        const bestStreak = Math.max(...parsed.map(h => h.streak || 0), 0);

        // Générer des données de graphique (fictives pour l'exemple)
        const streaks = parsed.map(h => h.streak || 0);
        const labels = parsed.map((h, i) => h.title || `H${i + 1}`);

        setStats({ total: parsed.length, doneToday, bestStreak });
        setChartData({ labels, streaks });
      }
    };
    loadStats();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📈 Statistiques</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nombre total d'habitudes :</Text>
        <Text style={styles.value}>{stats.total}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Habitudes faites aujourd'hui :</Text>
        <Text style={styles.value}>{stats.doneToday}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Meilleure série (streak) :</Text>
        <Text style={styles.value}>{stats.bestStreak} jours</Text>
      </View>

      {chartData.labels?.length > 0 && (
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Progression des séries</Text>
          <LineChart
            data={{
              labels: chartData.labels,
              datasets: [{ data: chartData.streaks }],
            }}
            width={Dimensions.get('window').width - 40}
            height={220}
            yAxisSuffix="j"
            chartConfig={{
              backgroundColor: '#1cc910',
              backgroundGradientFrom: '#f7f9fa',
              backgroundGradientTo: '#e8f0f2',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(52, 152, 219, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: { r: '5', strokeWidth: '2', stroke: '#3498db' },
            }}
            bezier
            style={styles.chart}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f3f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
  label: { fontSize: 16, color: '#555' },
  value: { fontSize: 20, fontWeight: 'bold', color: '#2980b9', marginTop: 5 },
  chartContainer: { marginTop: 30, alignItems: 'center' },
  chartTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  chart: { borderRadius: 10 },
});
