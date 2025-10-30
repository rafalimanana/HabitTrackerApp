# HabitTrackerApp

**HabitTrackerApp** est une application mobile développée avec **React Native (Expo)** permettant de suivre et gérer ses habitudes quotidiennes.  
Elle aide l’utilisateur à créer de bonnes routines, visualiser sa progression et maintenir sa motivation au quotidien.  

---

## **Fonctionnalités principales**

✅ **Gestion des habitudes**  
- Ajouter une nouvelle habitude (ex. : "Faire du sport", "Lire 30 minutes", "Boire 2L d’eau").  
- Modifier ou supprimer une habitude existante.  

✅ **Suivi quotidien**  
- Marquer une habitude comme réalisée grâce à un simple “toggle”.  
- Le compteur se réinitialise chaque jour pour un suivi journalier.  
- Suivi des “streaks” (nombre de jours consécutifs où une habitude est remplie).  

✅ **Statistiques & visualisation**  
- Affichage du nombre total d’habitudes accomplies chaque jour.  
- Graphique de progression hebdomadaire *(optionnel si tu l’as ajouté)*.  

✅ **Stockage local**  
- Toutes les données sont enregistrées dans **AsyncStorage**.  
- Les habitudes et statistiques persistent même après la fermeture de l’application.  

✅ **Interface claire et responsive**  
- Design minimaliste et agréable (utilisation de composants React Native).  
- Compatible Android & iOS (testé sur simulateurs Expo Go).  

---

## **Technologies utilisées**

| Domaine | Technologie |
|----------|--------------|
| Framework mobile | **React Native (Expo)** |
| Langage principal | **JavaScript (ES6+)** |
| Gestion d’état | **React Hooks (useState, useEffect)** |
| Stockage local | **AsyncStorage** |
| Navigation | **@react-navigation/native**, **@react-navigation/stack** |
| Outils | **Expo CLI**, **VS Code** |

---

## **Structure du projet**

HabitTrackerApp/
│
├── App.js                 # Point d’entrée principal
├── components/
│   ├── HabitItem.js       # Composant individuel d’habitude
│   └── HabitList.js       # Liste d’habitudes
│
├── screens/
│   ├── HomeScreen.js      # Écran principal
│   ├── AddHabitScreen.js  # Formulaire d’ajout d’habitude
│   ├── EditHabitScreen.js  # Formulaire de modification d’habitude
│   └── StatsScreen.js     # Écran des statistiques
│
├── assets/
│   └── icon.png           # Icônes ou images
│
└── package.json           # Dépendances et scripts


## **Dépendances clés**

- `expo` / `react-native` (via Expo)
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-native-async-storage/async-storage`
- `@react-native-picker/picker`
- `react-native-chart-kit`

Exemple (avec Expo) :  
```bash
npx expo install @react-navigation/native @react-navigation/native-stack \
  @react-native-async-storage/async-storage @react-native-picker/picker \
  react-native-chart-kit
```


## **Installation et exécution**

### Prérequis
- **Node.js** (version 16 ou +)  
- **npm** ou **yarn**  
- **Expo CLI** :  
  ```bash
  npm install -g expo-cli
  ```
### Étapes d’installation
#### Cloner le projet
```
git clone https://github.com/rafalimanana/HabitTrackerApp.git
cd HabitTrackerApp
```
#### Installer les dépendances
```
npm install
# ou
yarn install
```
#### Lancer l’application
```
npm run start
# ou
npx expo start
```
#### Ouvrir sur l'appareil
- Scanner le QR code avec l’app Expo Go (Android / iOS).
- Ou lancer sur simulateur :
```
npm run android
npm run ios
```
- Ou lancer sur web :
```
npm run web
```
