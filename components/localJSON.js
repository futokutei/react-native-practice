import {StyleSheet, Text, View, FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import LittleLemonHeader from './components/LittleLemonHeader';
import localData from './components/menuItem.json';

export default function LocalJSON() {
  return (
    <View style={styles.container}>
      <LittleLemonHeader />

      <FlatList
        data={localData.menu}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.innerContainer}>
            <Text style={styles.itemText}>{item.title}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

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
