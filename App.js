import { ScrollView, View, StyleSheet } from 'react-native';
import LittleLemonHeader from './components/LittleLemonHeader';
import AllRightsReceaved from './components/allrightreceaved';
import WelcomeScreen from './WelcomeScreen';
import MenuItems from './components/menuItems';
import SectionMenuItems from './components/sectionsMenuItems';
import LoginScreen from './components/LoginScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <LittleLemonHeader />
      <ScrollView contentContainerStyle = {styles.content}>
        <LoginScreen />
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
  content: {
    paddingTop: 30,
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});