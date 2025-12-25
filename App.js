import { ScrollView, View, StyleSheet } from 'react-native';
import LittleLemonHeader from './components/LittleLemonHeader';
import AllRightsReceaved from './components/allrightreceaved';
import WelcomeScreen from './WelcomeScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <LittleLemonHeader />
      <ScrollView 
        contentContainerStyle={styles.scrollViewContent}>
        <WelcomeScreen />
      </ScrollView>
      <AllRightsReceaved />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2e3533ff',
    justifyContent: 'space-between',
  },
  scrollViewContent: {
    paddingTop: 22 ,
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});