import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View, ActivityIndicator, FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import LittleLemonHeader from './components/LittleLemonHeader';

const App = () => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const getRequest = async () => {
    try {
      const response = await fetch(
        'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/menu-items-by-category.json'
      );
      const json = await response.json();
      setData(json.menu);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRequest();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.innerContainer}>
      <Text style={styles.itemText}>{item.title}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LittleLemonHeader />
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LittleLemonHeader />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2e3533ff',

  },
  list: {
    padding: 16,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
  },
  price: {
    color: '#666',
    fontSize: 20,
    color: '#F4CE14',
  },
  innerContainer: {
    paddingHorizontal: 40,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemText: {
    color: '#F4CE14',
    fontSize: 20,
  },
});
