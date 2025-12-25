import { View, Text, StyleSheet } from 'react-native';

export default function WelcomeScreen(){
    return (
        <View>
            <Text style={styles.title}>
                Ласкаво просимо до{'\n'} Little Lemon
            </Text>
            <Text style={styles.description}>
                Little Lemon – це чарівне бістро, де подають 
                прості страви та класичні {'\n'} коктейлі в жвавій,
                 але невимушеній обстановці.
                 Ми хотіли б почути{'\n'} більше про
                 ваш досвід роботи з нами!
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
  title: {
    color: 'white',
    fontSize: 32,
    padding: 10,
    textAlign: 'center'
  },
  description: {
    paddingTop: 22,
    color: 'white',
    fontSize: 18,
    textAlign: 'center'
  },
});