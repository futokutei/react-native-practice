import { View, Text, StyleSheet, TextInput } from 'react-native';
import React, { useState } from 'react';

const WelcomeScreen = () => {
  const [firstName, setFirstName] = useState('');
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
            <View style = {styles.textInputContainer}>
              <TextInput 
                style={styles.input}
                placeholder="First Name"
                value={firstName}
                onChangeText={setFirstName}
              />
            </View>
        </View>
    )
}

export default WelcomeScreen;

const styles = StyleSheet.create({
  title: {
    color: 'white',
    fontSize: 32,
    padding: 10,
    textAlign: 'center'
  },
  description: {
    paddingTop: 60,
    paddingBottom: 22,
    color: 'white',
    fontSize: 18,
    textAlign: 'center'
  },
  input: {
    height: 40,
    backgroundColor: 'white',
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    padding: 10,
  },
  textInputContainer: {
    paddingLeft: 15,
    paddingRight: 15,
  }
});