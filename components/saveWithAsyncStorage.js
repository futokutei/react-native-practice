import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Switch } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function App() {
  const [preferences, setPreferences] = React.useState({
    pushNotifications: false,
    emailMarketing: false,
    latestNews: false,
  });


  // Завантажити налаштування з AsyncStorage при запуску програми
  // додайте свій код сюди
  React.useEffect(() => {
  const loadPreferences = async () => {
    try {
      const storedPrefs = await AsyncStorage.getItem('preferences');
      if (storedPrefs !== null) {
        setPreferences(JSON.parse(storedPrefs));
      }
    } catch (e) {
      Alert.alert(`An error occurred: ${e.message}`);
    }
  };

  loadPreferences();
  }, []);



  // Зберегти налаштування в AsyncStorage, коли вони змінюються
  // додайте свій код сюди
  React.useEffect(() => {
  const savePreferences = async () => {
    try {
      await AsyncStorage.setItem(
        'preferences',
        JSON.stringify(preferences)
      );
    } catch (e) {
      Alert.alert(`An error occurred: ${e.message}`);
    }
  };

  savePreferences();
}, [preferences]);



  // Оновити state коли перемикач переключено
  const updateState = (key) => () =>
    setPreferences((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));


  return (
    <View style={styles.container}>
      <Text style={styles.header}>Налаштування</Text>
      <View style={styles.row}>
        <Text>Push-сповіщення</Text>
        <Switch
          value={preferences.pushNotifications}
          onValueChange={updateState('pushNotifications')}
        />
      </View>
      <View style={styles.row}>
        <Text>Надсилати email</Text>
        <Switch
          value={preferences.emailMarketing}
          onValueChange={updateState('emailMarketing')}
        />
      </View>
      <View style={styles.row}>
        <Text>Останні новини</Text>
        <Switch
          value={preferences.latestNews}
          onValueChange={updateState('latestNews')}
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  header: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
