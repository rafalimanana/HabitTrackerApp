import React from 'react';
import { SafeAreaView, StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HabitListScreen from './src/screens/HabitListScreen';
import AddHabitScreen from './src/screens/AddHabitScreen';
import EditHabitScreen from './src/screens/EditHabitScreen';
import StatsScreen from './src/screens/StatsScreen';
import { lightTheme, darkTheme } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  const scheme = useColorScheme(); // 'light' ou 'dark'
  const theme = scheme === 'dark' ? darkTheme : lightTheme;
  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HabitList">
        <Stack.Screen
          name="HabitList"
          component={HabitListScreen}
          options={{ title: 'Mes Habitudes' }}
        />
        <Stack.Screen
          name="AddHabit"
          component={AddHabitScreen}
          options={{ title: 'Ajouter une Habitude' }}
        />
        <Stack.Screen
          name="EditHabit"
          component={EditHabitScreen}
          options={{ title: 'Modifier l\'Habitude' }}
        />
        <Stack.Screen name="Stats" component={StatsScreen} options={{ title: 'Statistiques' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
