import { View, Text, StyleSheet, Image, useColorScheme} from 'react-native';



const WelcomeScreen = () => {
  const colorScheme = useColorScheme();
    return (
        <View>
          <View style={{ flexDirection: 'row', paddingLeft: 20}}>
              <Image style = {styles.logo} resizeMode='contain' source ={require('./assets/logo.png')}></Image>
              <Text style={[styles.title, colorScheme === 'light'? {color: 'black'}: {}]}>
                  Ласкаво просимо до{'\n'} Little Lemon
              </Text>
            </View>
            <Text style={[styles.description, colorScheme === 'light'? {color: 'black'}: {}]}>
                Little Lemon – це чарівне бістро, де подають 
                прості страви та класичні {'\n'} коктейлі в жвавій,
                 але невимушеній обстановці.
                 Ми хотіли б почути{'\n'} більше про
                 ваш досвід роботи з нами!
            </Text>
        </View>
    )
}

export default WelcomeScreen;

const styles = StyleSheet.create({
  title: {
    color: 'white',
    fontSize: 22,
    padding: 10,
    //textAlign: 'center'
  },
  description: {
    paddingTop: 60,
    paddingBottom: 22,
    color: 'white',
    fontSize: 18,
    textAlign: 'center'
  },
  logo: {
    width: 100,
    height: 100,
  }
});