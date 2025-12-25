import { View, Text, StyleSheet, TextInput, Pressable} from 'react-native';
import React, { useState } from 'react';



const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [message, setMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const textValidate = () => {
    if (!pass.trim() || !email.trim()) {
      return false;
    }
    return true;
  };

  const handleLogin = () => {
    if (textValidate()) {
      setIsLoggedIn(true);
    } else {
      setMessage('Помилка: заповніть всі поля');
      setIsLoggedIn(false);
    }
  };

if (isLoggedIn) {
 return (
  <View>
    <Text style={styles.title}>
      Ласкаво просимо до{'\n'} Little Lemon
    </Text>
    <Text style={styles.description} >Ви ввійшли до застосунку</Text>
  </View>
 )
}
else{
  return (
      <View>
          <Text style={styles.title}>
              Ласкаво просимо до{'\n'} Little Lemon
          </Text>
          <Text style={styles.description} >Ввійдіть, щоб продовжити</Text>
          <Text style={styles.description}>
              {message} 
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
            <Pressable onPress={handleLogin}>
              <View style = {styles.buttonStyle}>
                <Text style = {styles.buttonTextStyle} >
                  Ввійти
                </Text>
              </View>
            </Pressable>
          </View>
      </View>
  )
  }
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
    paddingTop: 20,
    paddingBottom: 10,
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
  },
   buttonStyle: {
    justifyContent: 'center',
    alignSelf: 'center',
    width: 200,
    height: 60,
    backgroundColor: '#EE9972',
    borderRadius: 40,
  },
  buttonTextStyle: {
    color: 'black',
    textAlign: 'center',
    fontSize: 22,
  }
});