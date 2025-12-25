import { ScrollView, View, StyleSheet, Pressable, Text} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from '@expo/vector-icons/Ionicons';
import LittleLemonHeader from './components/LittleLemonHeader';
import AllRightsReceaved from './components/allrightreceaved';
import WelcomeScreen from './WelcomeScreen';
import MenuItems from './components/menuItems';
import SectionMenuItems from './components/sectionsMenuItems';
import LoginScreen from './components/LoginScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
return (
    <View style={styles.container}>
      <LittleLemonHeader />
      <View style = {{flex: 1}}>
        <NavigationContainer>
          <Tab.Navigator initialRouteName = 'Login' screenOptions = {{headerShown: false, tabBarStyle: {backgroundColor: '#2e3533ff' }, tabTitleAlign: 'center',  tabBarActiveTintColor: '#fff', tabBarInactiveTintColor: '#6b6868ff'}}>
            <Tab.Screen name="Login" component={LoginScreen} options={{tabBarIcon: ({focused}) => <Ionicons name = {focused ? 'log-in' :'log-in-outline'} size = {30} color = {focused? '#fff' : '#615e5eff'} />}}/>
            <Tab.Screen name="Welcome" component={WelcomeScreen} options={{tabBarIcon: ({focused}) => <Ionicons name = {focused? 'person' :'person-outline'} size = {30} color = {focused?'#fff':'#615e5eff'} />}}/>
          </Tab.Navigator>
        </NavigationContainer>
      </View>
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