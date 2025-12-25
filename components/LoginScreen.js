import { View, Text, StyleSheet, TextInput} from 'react-native';
import React, { useState } from 'react';
 
const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
    return (
        <View>
            <Text style={styles.title}>
                Ласкаво просимо до{'\n'} Little Lemon
            </Text>
            <Text style={styles.description}>
                Ввійдіть, щоб продовжити
            </Text>
            <View style = {styles.textInputContainer}>
              <TextInput 
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                
              />
              <TextInput 
                style={styles.input}
                placeholder="Password"
                value={pass}
                onChangeText={setPass}
                secureTextEntry = {true}
              />
            </View>
        </View>
    )
}

export default LoginScreen;

const styles = StyleSheet.create({
  title: {
    color: 'white',
    fontSize: 32,
    padding: 10,
    textAlign: 'center'
  },
  description: {
    paddingTop: 60,
    paddingBottom: 40,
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