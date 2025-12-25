import { ScrollView, View, StyleSheet, Pressable, Text, useColorScheme} from 'react-native';
import LittleLemonHeader from './components/LittleLemonHeader';
import AllRightsReceaved from './components/allrightreceaved';
import WelcomeScreen from './WelcomeScreen';
import MenuItems from './components/menuItems';
import SectionMenuItems from './components/sectionsMenuItems';
import LoginScreen from './components/LoginScreen';



export default function App() {
  const colorScheme = useColorScheme();
    const colors = {
    background: colorScheme === 'dark' ? '#2e3533ff' : '#FFFFFF',
  };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      justifyContent: 'space-between',
    },
    content: {
      paddingTop: 30,
      flexGrow: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
  });
  return (
    <View style={styles.container}>
      <LittleLemonHeader />
      <ScrollView contentContainerStyle = {styles.content}>
        <WelcomeScreen />
      </ScrollView>
      
      <AllRightsReceaved />
    </View>
  );
}

