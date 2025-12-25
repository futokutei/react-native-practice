import { View, Text, StyleSheet } from 'react-native';

export default function LittleLemonHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Little Lemon
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
  },
  text: {
    padding: 35,
    fontSize: 30,
    color: '#000000ff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
});