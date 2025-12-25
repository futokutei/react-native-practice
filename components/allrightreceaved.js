import { View, Text, StyleSheet } from 'react-native';

export default function AllRightsReceaved() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Усі права захищені Little Lemon, 2025
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EE9972',
  },
  text: {
    padding: 11,
    fontSize: 15,
    color: 'black',
    textAlign: 'left',
    fontStyle: 'italic',
    textAlign: 'center'
  },
});